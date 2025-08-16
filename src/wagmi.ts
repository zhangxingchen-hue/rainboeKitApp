import { getDefaultConfig, connectorsForWallets } from '@rainbow-me/rainbowkit';
import {
  arbitrum,
  base,
  mainnet,
  optimism,
  polygon,
  sepolia,
} from 'wagmi/chains';
import { 
  rainbowWallet,
  walletConnectWallet,
  metaMaskWallet,       // 添加 MetaMask 钱包
  coinbaseWallet,       // 添加 Coinbase 钱包
  trustWallet,          // 添加 Trust 钱包
  injectedWallet,       // 添加注入式钱包（支持小狐狸等）
  ledgerWallet,  // 添加 Ledger 硬件钱包
} from '@rainbow-me/rainbowkit/wallets';
import { createConfig } from 'wagmi';

// 自定义钱包分组配置
const connectors = connectorsForWallets(
  [
    {
      groupName: 'Popular Wallets',  // 第一组：常用钱包
      wallets: [
        metaMaskWallet,
        rainbowWallet,
        trustWallet,
      ],
    },
    {
      groupName: 'Other Options',    // 第二组：其他选项
      wallets: [
        coinbaseWallet,
        ledgerWallet,
        walletConnectWallet,
        injectedWallet,  // 支持任何兼容 EIP-1193 的钱包
      ],
    },
  ],
  {
    appName: 'Your App Name',      // 修改为你的应用名称
    projectId: 'f74df4b8d2ad87f72369f22d948dd25d',  // 替换为你的 WalletConnect 项目 ID
  }
);


export const config = getDefaultConfig({
  appName: 'RainbowKit App',
  projectId: 'f74df4b8d2ad87f72369f22d948dd25d',
  chains: [
    mainnet, //    
    polygon,///ˈpɑːliɡɑːn/ 多边形  采用侧链技术提升交易速度并降低Gas费用
    optimism, ///ˈɑːptɪmɪzəm/ 乐观主义     Rollup rula:p   基于Optimistic Rollup的Layer2方案
    arbitrum, // a:btra:m 仲裁    同为以太坊Layer2扩容方案
    base,  //Coinbase推出的EVM兼容链
    sepolia //测试网
    // ...(process.env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
  ],
  ssr: true, 
});

