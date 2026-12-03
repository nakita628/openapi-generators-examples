import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTestnetFaucet = os.getTestnetFaucet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsAddrAddress = os.getTestnetInsAddrAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsAddrAddressBalance = os.getTestnetInsAddrAddressBalance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetInsAddrAddressTotalReceived =
  os.getTestnetInsAddrAddressTotalReceived.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsAddrAddressTotalSent = os.getTestnetInsAddrAddressTotalSent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetInsAddrAddressUnconfirmedBalance =
  os.getTestnetInsAddrAddressUnconfirmedBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsAddrAddressUtxo = os.getTestnetInsAddrAddressUtxo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetInsBlockIndexBlockindex = os.getTestnetInsBlockIndexBlockindex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetInsBlockBlockhash = os.getTestnetInsBlockBlockhash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetInsRawtxTxid = os.getTestnetInsRawtxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsStatus = os.getTestnetInsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsSync = os.getTestnetInsSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestnetInsTxSend = os.postTestnetInsTxSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsTxTxid = os.getTestnetInsTxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetInsTxs = os.getTestnetInsTxs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetNtp1AddressinfoAddress = os.getTestnetNtp1AddressinfoAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestnetNtp1Broadcast = os.postTestnetNtp1Broadcast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestnetNtp1Burntoken = os.postTestnetNtp1Burntoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestnetNtp1Issue = os.postTestnetNtp1Issue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestnetNtp1Sendtoken = os.postTestnetNtp1Sendtoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetNtp1StakeholdersTokenid = os.getTestnetNtp1StakeholdersTokenid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetNtp1TokenidTokensymbol = os.getTestnetNtp1TokenidTokensymbol.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetNtp1TokenmetadataTokenid = os.getTestnetNtp1TokenmetadataTokenid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestnetNtp1TokenmetadataTokenidUtxo =
  os.getTestnetNtp1TokenmetadataTokenidUtxo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestnetNtp1TransactioninfoTxid = os.getTestnetNtp1TransactioninfoTxid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
