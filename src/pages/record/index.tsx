import { ConnectButton } from '@rainbow-me/rainbowkit';
import { storyRoom } from '../../abi/storyRoom';
import type { NextPage } from 'next';
import Head from 'next/head';
import { formatUnits, parseUnits} from "viem"
import { useAccount, useBalance, useChains, useSwitchChain, useSignMessage, useWriteContract } from 'wagmi';
import { useReadContract, useReadContracts, useWaitForTransactionReceipt, useSendTransaction, useDisconnect} from 'wagmi' 
import styles from '../../styles/Home.module.css';
import {  Button } from '@mui/material'
import { LoadingButton } from '@mui/lab';
import { parseEther } from 'viem';
import { sepolia } from 'viem/chains';
import { useEthersSigner } from '../../abi/hooks/useEthersSigner';
import  { useStakeContract } from '../../abi/hooks/useEthersContract';
import { useEffect, useState } from 'react';

const Record = () => {
  const siger = useEthersSigner({chainId:sepolia.id});
  const stakeContract = useStakeContract(siger);
  // console.log('siger >>>>>>', siger);
  const [ eth , setEth] = useState();
  const [ loading , setLoading] = useState(false);
  
  
  useEffect(() =>{
    const getEndblock = async() =>{
      console.log('stakeContract?????', stakeContract ? JSON.parse(JSON.stringify(stakeContract)) : '');
      const res = await stakeContract.getContractBalance();
      // console.log('res?????', res)
      setEth(res);
      const endBlock = await stakeContract.getBalance();
      console.log('endBlock?????', formatUnits(BigInt(endBlock || 0), 18));

    };

    // console.log('stakeContract.provider?????', stakeContract.provider)
     if(stakeContract.target){
      getEndblock();
     };
  }, [stakeContract.target]);

  const writeContract2 = async () => {
    if(stakeContract.target){
      try {
        setLoading(true);
        // const deposit = await stakeContract.deposit('参数1','参数2',{value: parseUnits('0.00015',18)});
        const deposit = await stakeContract.deposit({value: parseUnits('0.00015',18)});
        console.log('deposit?????', deposit);
        if(deposit){
          const depositRes = await deposit.wait();
          console.log('depositRes?????', depositRes);
        }
        setLoading(false);
      } catch(err:any){
        setLoading(false);
        console.log("err>>>>",err);
        console.log("err>>>>",err.message);
        // if (err.code === 4001) {
        //   // 用户拒绝处理
        //   console.log("用户取消交易");
        // } else if (err.code === -32603) {
        //   // 交易失败处理
        //   console.error("交易执行失败", err.data.message);
        // }
      };
     };
  }

  return (
    <div className={styles.content}>
     我是record页面？
      <div>余额为： { formatUnits(BigInt(eth || 0), 18) } ETH</div>
   
      <LoadingButton loading={loading} onClick={()=> writeContract2() }>
        native 转账
      </LoadingButton>
    </div>
  )
};

export default Record;
