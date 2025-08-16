import { ethers } from 'ethers'
import { useEffect, useState } from 'react';


const Record = () => {

  // 创建钱包实例
  const createWallet = () => {
    const wallet = ethers.Wallet.createRandom()
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
      mnemonic: wallet.mnemonic.phrase
    }
  }

  // 连接 MetaMask
  const connectMetaMask = async () => {
    const provider = new ethers.providers.Web3Provider(window.ethereum)
    await provider.send("eth_requestAccounts", [])
    return provider.getSigner()
  }

  useEffect(()=>{
    createWallet();
    connectMetaMask();
  },[])

  return (
    <div>另一种方法链接钱包</div>
  )
}