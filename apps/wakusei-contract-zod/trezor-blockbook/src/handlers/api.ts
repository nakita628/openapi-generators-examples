import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiStatus = os.getApiStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApi = os.getApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2BlockIndexHeight = os.getApiV2BlockIndexHeight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2BlockBlockId = os.getApiV2BlockBlockId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2RawblockBlockId = os.getApiV2RawblockBlockId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2BlockFilters = os.getApiV2BlockFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2TxTxid = os.getApiV2TxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2TxSpecificTxid = os.getApiV2TxSpecificTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRawtxTxid = os.getApiRawtxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2SendtxHex = os.getApiV2SendtxHex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2Sendtx = os.postApiV2Sendtx.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2AddressAddress = os.getApiV2AddressAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2XpubXpub = os.getApiV2XpubXpub.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2UtxoDescriptor = os.getApiV2UtxoDescriptor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2BalancehistoryDescriptor = os.getApiV2BalancehistoryDescriptor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2ContractContract = os.getApiV2ContractContract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2EstimatefeeBlocks = os.getApiV2EstimatefeeBlocks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2FeestatsBlockId = os.getApiV2FeestatsBlockId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Tickers = os.getApiV2Tickers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2MultiTickers = os.getApiV2MultiTickers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2TickersList = os.getApiV2TickersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1BlockIndexHeight = os.getApiV1BlockIndexHeight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1TxTxid = os.getApiV1TxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AddressAddress = os.getApiV1AddressAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UtxoAddress = os.getApiV1UtxoAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1BlockBlockId = os.getApiV1BlockBlockId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EstimatefeeBlocks = os.getApiV1EstimatefeeBlocks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SendtxHex = os.getApiV1SendtxHex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Sendtx = os.postApiV1Sendtx.handler(async ({ input }) => { throw new Error('Not implemented') })
