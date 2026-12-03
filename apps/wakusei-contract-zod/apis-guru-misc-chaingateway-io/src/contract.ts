import { oc } from '@orpc/contract'
import {
  ClearAddressRequestSchema,
  ClearAddressSchema,
  DeleteAddressRequestSchema,
  DeleteAddressSchema,
  ExportAddressRequestSchema,
  ExportAddressSchema,
  GetBlockRequestSchema,
  GetBlockSchema,
  GetEthereumBalanceRequestSchema,
  GetEthereumBalanceSchema,
  GetExchangeRateRequestSchema,
  GetExchangeRateSchema,
  GetGasPriceSchema,
  GetLastBlockNumberSchema,
  GetTokenBalanceRequestSchema,
  GetTokenBalanceSchema,
  GetTokenRequestSchema,
  GetTokenSchema,
  GetTransactionsRequestSchema,
  GetTransactionsSchema,
  ImportAddressRequestSchema,
  ImportAddressSchema,
  ListAddressesSchema,
  ListFailedIPNsSchema,
  ListSubscribedAddressesSchema,
  NewAddressRequestSchema,
  NewAddressSchema,
  ResendFailedIPNRequestSchema,
  ResendFailedIPNSchema,
  SendEthereumRequestSchema,
  SendEthereumSchema,
  SendTokenRequestSchema,
  SendTokenSchema,
  SubscribeAddressRequestSchema,
  SubscribeAddressSchema,
  UnsubscribeAddressRequestSchema,
  UnsubscribeAddressSchema,
} from './components'

export const contract = {
  postClearAddress: oc
    .route({
      method: 'POST',
      path: '/clearAddress',
      tags: ['Transaction Requests'],
      summary: 'clearAddress',
      description:
        'Sends all available ethereum funds of an address to a specified receiver address.',
    })
    .input(ClearAddressRequestSchema)
    .output(ClearAddressSchema),
  postDeleteAddress: oc
    .route({
      method: 'POST',
      path: '/deleteAddress',
      tags: ['Address Requests'],
      summary: 'deleteAddress',
      description: 'Deletes an existing ethereum address. Be careful when using this function.',
    })
    .input(DeleteAddressRequestSchema)
    .output(DeleteAddressSchema),
  postExportAddress: oc
    .route({
      method: 'POST',
      path: '/exportAddress',
      tags: ['Address Requests'],
      summary: 'exportAddress',
      description: 'Returns all ethereum addresses created with an account.',
    })
    .input(ExportAddressRequestSchema)
    .output(ExportAddressSchema),
  postGetBlock: oc
    .route({
      method: 'POST',
      path: '/getBlock',
      tags: ['Info Requests'],
      summary: 'getBlock',
      description: 'Returns information of an ethereum block with or without transactions',
    })
    .input(GetBlockRequestSchema)
    .output(GetBlockSchema),
  postGetEthereumBalance: oc
    .route({
      method: 'POST',
      path: '/getEthereumBalance',
      tags: ['Info Requests'],
      summary: 'getEthereumBalance',
      description: 'Returns the ethereum balance of a given address.',
    })
    .input(GetEthereumBalanceRequestSchema)
    .output(GetEthereumBalanceSchema),
  postGetExchangeRate: oc
    .route({
      method: 'POST',
      path: '/getExchangeRate',
      tags: ['Info Requests'],
      summary: 'getExchangeRate',
      description: 'Returns the current Ethereum price in Euro or US Dollar.',
    })
    .input(GetExchangeRateRequestSchema)
    .output(GetExchangeRateSchema),
  postGetGasPrice: oc
    .route({
      method: 'POST',
      path: '/getGasPrice',
      tags: ['Info Requests'],
      summary: 'getGasPrice',
      description: 'Returns the current gas price in GWEI.',
    })
    .output(GetGasPriceSchema),
  postGetLastBlockNumber: oc
    .route({
      method: 'POST',
      path: '/getLastBlockNumber',
      tags: ['Info Requests'],
      summary: 'getLastBlockNumber',
      description: 'Returns the block number of the last mined ethereum block.',
    })
    .output(GetLastBlockNumberSchema),
  postGetToken: oc
    .route({
      method: 'POST',
      path: '/getToken',
      tags: ['Info Requests'],
      summary: 'getToken',
      description:
        'Returns information about a specific ERC20 token like name, symbol, decimal places and total supply.',
    })
    .input(GetTokenRequestSchema)
    .output(GetTokenSchema),
  postGetTokenBalance: oc
    .route({
      method: 'POST',
      path: '/getTokenBalance',
      tags: ['Info Requests'],
      summary: 'getTokenBalance',
      description: 'Returns the token balance of a given address.',
    })
    .input(GetTokenBalanceRequestSchema)
    .output(GetTokenBalanceSchema),
  postGetTransactions: oc
    .route({
      method: 'POST',
      path: '/getTransactions',
      tags: ['Info Requests'],
      summary: 'getTransactions',
      description:
        'Returns information like confirmations, token contract address, amount, gas price and more of a given transaction.',
    })
    .input(GetTransactionsRequestSchema)
    .output(GetTransactionsSchema),
  postImportAddress: oc
    .route({
      method: 'POST',
      path: '/importAddress',
      tags: ['Address Requests'],
      summary: 'importAddress',
      description: 'Returns all ethereum addresses created with an account.',
    })
    .input(ImportAddressRequestSchema)
    .output(ImportAddressSchema),
  postListAddresses: oc
    .route({
      method: 'POST',
      path: '/listAddresses',
      tags: ['Address Requests'],
      summary: 'listAddresses',
      description: 'Returns all ethereum addresses created with an account.',
    })
    .output(ListAddressesSchema),
  postListFailedIPNs: oc
    .route({
      method: 'POST',
      path: '/listFailedIPNs',
      tags: ['Subscription/IPN Requests'],
      summary: 'listFailedIPNs',
      description: 'Returns all subscriptions/IPNs created with an account.',
    })
    .output(ListFailedIPNsSchema),
  postListSubscribedAddresses: oc
    .route({
      method: 'POST',
      path: '/listSubscribedAddresses',
      tags: ['Subscription/IPN Requests'],
      summary: 'listSubscribedAddresses',
      description: 'Returns all subscriptions/IPNs created with an account.',
    })
    .output(ListSubscribedAddressesSchema),
  postNewAddress: oc
    .route({
      method: 'POST',
      path: '/newAddress',
      tags: ['Address Requests'],
      summary: 'newAddress',
      description:
        "Generates a new ethereum addresses you can use to send or receive funds. Do not lose the password! We can't restore access to an address if you lose it.",
    })
    .input(NewAddressRequestSchema)
    .output(NewAddressSchema),
  postResendFailedIPN: oc
    .route({
      method: 'POST',
      path: '/resendFailedIPN',
      tags: ['Subscription/IPN Requests'],
      summary: 'resendFailedIPN',
      description: 'Returns all subscriptions/IPNs created with an account.',
    })
    .input(ResendFailedIPNRequestSchema)
    .output(ResendFailedIPNSchema),
  postSendEthereum: oc
    .route({
      method: 'POST',
      path: '/sendEthereum',
      tags: ['Transaction Requests'],
      summary: 'sendEthereum',
      description:
        'Sends ethereum from an address controlled by the account to a specified receiver address.',
    })
    .input(SendEthereumRequestSchema)
    .output(SendEthereumSchema),
  postSendToken: oc
    .route({
      method: 'POST',
      path: '/sendToken',
      tags: ['Transaction Requests'],
      summary: 'sendToken',
      description:
        'Sends ERC20 tokens from an address controlled by the account to a specified receiver address. The token contract address is needed to specify the token. The use of the identifier parameter is recommend and awaits an unique string. Whenever a transaction is beeing sent, the identifier is checked and the transaction gets dropped if there is one with that identifier already.',
    })
    .input(SendTokenRequestSchema)
    .output(SendTokenSchema),
  postSubscribeAddress: oc
    .route({
      method: 'POST',
      path: '/subscribeAddress',
      tags: ['Subscription/IPN Requests'],
      summary: 'subscribeAddress',
      description:
        "Creates a new subscription/IPN for the given address (and contractaddress). You will receive a notification to the given url every time a deposit is received. Unsubscribe the address before sending tokens/ETH from it or you won't get reliable notifications anymore.\r\n",
    })
    .input(SubscribeAddressRequestSchema)
    .output(SubscribeAddressSchema),
  postUnsubscribeAddress: oc
    .route({
      method: 'POST',
      path: '/unsubscribeAddress',
      tags: ['Subscription/IPN Requests'],
      summary: 'unsubscribeAddress',
      description:
        'Deletes an existing subscription/IPN for the given address (and contractaddress).',
    })
    .input(UnsubscribeAddressRequestSchema)
    .output(UnsubscribeAddressSchema),
}
