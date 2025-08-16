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

const Home: NextPage = () => {

//  console.log('parseUnits>>>>>', parseUnits('0.0001',18))
  const { address, chain, chainId, isConnected } = useAccount();
  const { switchChain } = useSwitchChain();
  const { writeContractAsync, status, data:resData } = useWriteContract();
  const receipt = useWaitForTransactionReceipt({
    hash: resData
  });
  const { sendTransaction, status: transactionStatus, data:transaction } = useSendTransaction();
  console.log('transactionStatus>>>>>', transactionStatus) //此写法就能监听到确认转账后的回调



  const { signMessageAsync, isPending } = useSignMessage(
  //   {
  //   mutation: {
  //     onSuccess: (data) => {
  //       console.log('签名成功:', data)
  //     },
  //     onError: (error) => {
  //       console.error('签名失败:', error)
  //     }
  //   }
  // }
 )
  // const chains = useChains();
  // console.log('chain>>>>', chain);
  // const { data, error } = useBalance({address});
  // console.log('data>>>>', data);


  const resoult = useReadContract({
    abi:storyRoom,
    address: '0xdc716D0fb065f165117a4D26A4794EA396FbAF71',
    functionName: 'getContractBalance',
    // args:[], //调用时传的参数
    // query: {} //满足什么的时候采取调用
  })

  const { data, error } = useReadContracts({
    contracts:[
      {
        abi:storyRoom,
        address: '0xdc716D0fb065f165117a4D26A4794EA396FbAF71',
        functionName: 'getContractBalance',
      },
      {
        abi:storyRoom,
        address: '0x3e9a4188d5cd1828d55a0a95b2af5eeb94ee3b9c',
        functionName: 'getBalance',
      },
    ]
  })

  // console.log({'resoults1111': data} );

  const gosignMessage = async () => {
    const res = await signMessageAsync({ message : 'hello'})
    console.log('res>>>>>', res)
  }

  const writeContract2 = async () => {
    const res = await writeContractAsync({ 
      abi:storyRoom,
      address: '0x3e9a4188d5cd1828d55a0a95b2af5eeb94ee3b9c',
      functionName: 'deposit',
   
      value: parseUnits('0.0001',18)
   });

    console.log('writeContract>>>>>', res)
    // console.log('result>>>>>', result)
  }

  
  const nativeTansection = async () => {
    const res = await sendTransaction({ 
      to: '0x3e9a4188d5cd1828d55a0a95b2af5eeb94ee3b9c',
      // functionName: 'deposit',
      value: parseEther('0.00015')
   });

    console.log('sendTransaction>>>>>', res)
    // console.log('result>>>>>', result)
  }
  // console.log('parseEther>>>>>', parseEther('0.01'))

  return (
    <div className={styles.content}>
      {resoult.data ? `读取合约的总余额：${ formatUnits(resoult.data , 18) } ETH`  : ''}
      <div></div>
      {data?.length ? `一次读取多个合约的余额：${ formatUnits(data[1].result, 18) } ETH`  : ''}
      <div>
        <button onClick={()=> gosignMessage() }
        >签名</button>
      </div>

      <div>
        <Button onClick={()=> writeContract2() }
        >给另一个合约转账</Button>
      </div>

      <LoadingButton loading={transactionStatus === 'success' || transactionStatus === 'idle' ?false  :true} onClick={()=> nativeTansection() }>
        native 转账
      </LoadingButton>



    </div>
  );
};

export default Home;
