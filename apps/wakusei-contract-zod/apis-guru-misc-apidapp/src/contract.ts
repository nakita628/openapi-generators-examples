import { oc } from '@orpc/contract'
import * as z from 'zod'
import { EmptySchema } from './components'

export const contract = {
  postAccount: oc
    .route({
      method: 'POST',
      path: '/account',
      description: 'Create new account',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getAccountId: oc
    .route({
      method: 'GET',
      path: '/account/{id}',
      description: 'Get account balance',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  getBlock: oc
    .route({
      method: 'GET',
      path: '/block',
      description: 'Access detailed block information',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getBlockId: oc
    .route({
      method: 'GET',
      path: '/block/{id}',
      description: 'Get information about particular block',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  getBlockIdTransaction: oc
    .route({
      method: 'GET',
      path: '/block/{id}/transaction',
      description: 'Get transaction count within block',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  getBlockIdTransactionIndex: oc
    .route({
      method: 'GET',
      path: '/block/{id}/transaction/{index}',
      description: 'Get information about particular transaction within block',
      successDescription: '200 response',
    })
    .input(z.object({ index: z.string(), id: z.string() }))
    .output(EmptySchema),
  getBlockchain: oc
    .route({
      method: 'GET',
      path: '/blockchain',
      description: 'Get a list of supported blockchains',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getBlockchainId: oc
    .route({
      method: 'GET',
      path: '/blockchain/{id}',
      description: 'Get information about blockchain woth given id',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  postContract: oc
    .route({
      method: 'POST',
      path: '/contract',
      description: 'Create a new smart contract',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getContractId: oc
    .route({
      method: 'GET',
      path: '/contract/{id}',
      description: 'Get contract balance',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  postContractId: oc
    .route({
      method: 'POST',
      path: '/contract/{id}',
      description: 'Call the contract',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  getErc20: oc
    .route({
      method: 'GET',
      path: '/erc20',
      description: 'Get token information such as name, total amount in circulation, etc',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  postErc20: oc
    .route({ method: 'POST', path: '/erc20', successDescription: '200 response' })
    .output(EmptySchema),
  getErc20Address: oc
    .route({
      method: 'GET',
      path: '/erc20/{address}',
      description: 'Get information amout token balance in the account',
      successDescription: '200 response',
    })
    .input(z.object({ address: z.string() }))
    .output(EmptySchema),
  postErc20Address: oc
    .route({
      method: 'POST',
      path: '/erc20/{address}',
      description: 'Transfer tokens to another account',
      successDescription: '200 response',
    })
    .input(z.object({ address: z.string() }))
    .output(EmptySchema),
  getKey: oc
    .route({ method: 'GET', path: '/key', successDescription: '200 response' })
    .input(z.object({ token: z.string().exactOptional() }))
    .output(EmptySchema),
  postKey: oc
    .route({ method: 'POST', path: '/key', successDescription: '200 response' })
    .output(EmptySchema),
  deleteKeyKey: oc
    .route({ method: 'DELETE', path: '/key/{key}', successDescription: '200 response' })
    .input(z.object({ key: z.string() }))
    .output(EmptySchema),
  postTransaction: oc
    .route({
      method: 'POST',
      path: '/transaction',
      description: 'Create a new transaction. Transfer Ether between accounts',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getTransactionHash: oc
    .route({
      method: 'GET',
      path: '/transaction/{hash}',
      description: 'Get information about transaction by the transaction hash value',
      successDescription: '200 response',
    })
    .input(z.object({ hash: z.string() }))
    .output(EmptySchema),
  getTransactionHashReceipt: oc
    .route({
      method: 'GET',
      path: '/transaction/{hash}/receipt',
      description: 'Get receipt detail information',
      successDescription: '200 response',
    })
    .input(z.object({ hash: z.string() }))
    .output(EmptySchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      description: 'Get API version info',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getWallet: oc
    .route({
      method: 'GET',
      path: '/wallet',
      description: 'Get current account balance',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  postWallet: oc
    .route({
      method: 'POST',
      path: '/wallet',
      description: 'Create personal wallet',
      successDescription: '200 response',
    })
    .output(EmptySchema),
  getWalletAccount: oc
    .route({ method: 'GET', path: '/wallet/account', successDescription: '200 response' })
    .output(EmptySchema),
  postWalletAccount: oc
    .route({ method: 'POST', path: '/wallet/account', successDescription: '200 response' })
    .output(EmptySchema),
  getWalletAccountId: oc
    .route({
      method: 'GET',
      path: '/wallet/account/{id}',
      description: 'Get account balance',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  postWalletAccountIdContract: oc
    .route({
      method: 'POST',
      path: '/wallet/account/{id}/contract',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  postWalletAccountIdErc20: oc
    .route({
      method: 'POST',
      path: '/wallet/account/{id}/erc20',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
  postWalletAccountIdPay: oc
    .route({
      method: 'POST',
      path: '/wallet/account/{id}/pay',
      description: 'Send payment from the account held within the wallet',
      successDescription: '200 response',
    })
    .input(z.object({ id: z.string() }))
    .output(EmptySchema),
}
