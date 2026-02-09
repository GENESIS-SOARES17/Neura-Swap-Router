// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title IERC20
 * @dev Interface for ERC20 tokens
 */
interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
}

/**
 * @title NeuraSwapRouter
 * @dev Simple swap router for Neura Testnet tokens
 * Supports swapping between WANKR, ztUSD, SOL, POL, and SUI tokens
 * No OpenZeppelin dependencies - all implementations are manual
 */
contract NeuraSwapRouter {
    // ============ ReentrancyGuard Implementation ============
    uint256 private constant NOT_ENTERED = 1;
    uint256 private constant ENTERED = 2;
    uint256 private _status;

    modifier nonReentrant() {
        require(_status != ENTERED, "ReentrancyGuard: reentrant call");
        _status = ENTERED;
        _;
        _status = NOT_ENTERED;
    }

    // ============ Ownable Implementation ============
    address private _owner;

    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == _owner, "Ownable: caller is not the owner");
        _;
    }

    function owner() public view returns (address) {
        return _owner;
    }

    function transferOwnership(address newOwner) public onlyOwner {
        require(newOwner != address(0), "Ownable: new owner is the zero address");
        emit OwnershipTransferred(_owner, newOwner);
        _owner = newOwner;
    }

    // ============ Token Addresses on Neura Testnet ============
    address public constant WANKR = 0x422F5Eae5fEE0227FB31F149E690a73C4aD02dB8;
    address public constant ZTUSD = 0x9423c6C914857e6DaAACe3b585f4640231505128;
    address public constant SOL = 0xaFafC2942bA7f1C47a9E453ea1a55be3C5a55652;
    address public constant POL = 0x5Ac7435DC9Ca69C85Bfc09187D2D9BdC5cDEf711;
    address public constant SUI = 0x6a283F60975099f2B361607Faf8CF7a683e3F4e6;

    // Exchange rates (simplified 1:1 for testnet, scaled by 1e18)
    mapping(address => mapping(address => uint256)) public exchangeRates;

    // Track user swap counts
    mapping(address => uint256) public userSwapCount;

    // Events
    event Swap(
        address indexed user,
        address indexed tokenIn,
        address indexed tokenOut,
        uint256 amountIn,
        uint256 amountOut
    );
    event RateUpdated(address tokenIn, address tokenOut, uint256 rate);
    event LiquidityAdded(address indexed token, uint256 amount);
    event LiquidityRemoved(address indexed token, uint256 amount);

    constructor() {
        _owner = msg.sender;
        _status = NOT_ENTERED;
        
        // Initialize default 1:1 exchange rates (scaled by 1e18)
        _setRate(WANKR, ZTUSD, 1e18);
        _setRate(ZTUSD, WANKR, 1e18);
        _setRate(WANKR, SOL, 1e18);
        _setRate(SOL, WANKR, 1e18);
        _setRate(WANKR, POL, 1e18);
        _setRate(POL, WANKR, 1e18);
        _setRate(WANKR, SUI, 1e18);
        _setRate(SUI, WANKR, 1e18);
        _setRate(ZTUSD, SOL, 1e18);
        _setRate(SOL, ZTUSD, 1e18);
        _setRate(ZTUSD, POL, 1e18);
        _setRate(POL, ZTUSD, 1e18);
        _setRate(ZTUSD, SUI, 1e18);
        _setRate(SUI, ZTUSD, 1e18);
        _setRate(SOL, POL, 1e18);
        _setRate(POL, SOL, 1e18);
        _setRate(SOL, SUI, 1e18);
        _setRate(SUI, SOL, 1e18);
        _setRate(POL, SUI, 1e18);
        _setRate(SUI, POL, 1e18);
    }

    function _setRate(address tokenIn, address tokenOut, uint256 rate) internal {
        exchangeRates[tokenIn][tokenOut] = rate;
    }

    function setExchangeRate(
        address tokenIn,
        address tokenOut,
        uint256 rate
    ) external onlyOwner {
        exchangeRates[tokenIn][tokenOut] = rate;
        emit RateUpdated(tokenIn, tokenOut, rate);
    }

    function getAmountOut(
        address tokenIn,
        address tokenOut,
        uint256 amountIn
    ) public view returns (uint256) {
        uint256 rate = exchangeRates[tokenIn][tokenOut];
        require(rate > 0, "Pair not supported");
        return (amountIn * rate) / 1e18;
    }

    function swap(
        address tokenIn,
        address tokenOut,
        uint256 amountIn,
        uint256 minAmountOut
    ) external nonReentrant returns (uint256 amountOut) {
        require(tokenIn != tokenOut, "Same token");
        require(amountIn > 0, "Zero amount");

        amountOut = getAmountOut(tokenIn, tokenOut, amountIn);
        require(amountOut >= minAmountOut, "Slippage exceeded");

        // Check router has enough liquidity
        require(
            IERC20(tokenOut).balanceOf(address(this)) >= amountOut,
            "Insufficient liquidity"
        );

        // Transfer tokens from user to router
        bool success = IERC20(tokenIn).transferFrom(msg.sender, address(this), amountIn);
        require(success, "TransferFrom failed");

        // Transfer tokens from router to user
        success = IERC20(tokenOut).transfer(msg.sender, amountOut);
        require(success, "Transfer failed");

        // Increment user swap count
        userSwapCount[msg.sender]++;

        emit Swap(msg.sender, tokenIn, tokenOut, amountIn, amountOut);
    }

    function getUserSwapCount(address user) external view returns (uint256) {
        return userSwapCount[user];
    }

    // Admin function to add liquidity
    function addLiquidity(address token, uint256 amount) external onlyOwner {
        bool success = IERC20(token).transferFrom(msg.sender, address(this), amount);
        require(success, "TransferFrom failed");
        emit LiquidityAdded(token, amount);
    }

    // Admin function to remove liquidity
    function removeLiquidity(address token, uint256 amount) external onlyOwner {
        bool success = IERC20(token).transfer(msg.sender, amount);
        require(success, "Transfer failed");
        emit LiquidityRemoved(token, amount);
    }

    function getBalance(address token) external view returns (uint256) {
        return IERC20(token).balanceOf(address(this));
    }

    // Emergency withdraw function
    function emergencyWithdraw(address token) external onlyOwner {
        uint256 balance = IERC20(token).balanceOf(address(this));
        if (balance > 0) {
            IERC20(token).transfer(msg.sender, balance);
        }
    }
}
