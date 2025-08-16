import { Contract, type Signer, Provider, JsonRpcProvider, Wallet } from 'ethers';
import { useEthersProvider } from './useEthersProvider';
import { useAccount } from 'wagmi';
import { storyRoom } from '../storyRoom';
import { sepolia } from 'viem/chains'

const useStakeContract = (signer?:Signer) => {
  const { address, chain, chainId, isConnected } = useAccount();
  const provider = useEthersProvider({chainId:sepolia.id});
  // console.log('provider>>>>', provider);

  return new Contract('0x3e9a4188d5cd1828d55a0a95b2af5eeb94ee3b9c', storyRoom, signer || provider);
};

export {
  useStakeContract
};