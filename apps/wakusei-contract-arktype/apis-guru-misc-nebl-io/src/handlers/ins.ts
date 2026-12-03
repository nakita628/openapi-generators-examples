import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInsAddrAddress = os.getInsAddrAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsAddrAddressBalance = os.getInsAddrAddressBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsAddrAddressTotalReceived = os.getInsAddrAddressTotalReceived.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsAddrAddressTotalSent = os.getInsAddrAddressTotalSent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsAddrAddressUnconfirmedBalance = os.getInsAddrAddressUnconfirmedBalance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsAddrAddressUtxo = os.getInsAddrAddressUtxo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsBlockIndexBlockindex = os.getInsBlockIndexBlockindex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsBlockBlockhash = os.getInsBlockBlockhash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsRawtxTxid = os.getInsRawtxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsStatus = os.getInsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsSync = os.getInsSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInsTxSend = os.postInsTxSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsTxTxid = os.getInsTxTxid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsTxs = os.getInsTxs.handler(async ({ input }) => { throw new Error('Not implemented') })
