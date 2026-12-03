import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNtp1AddressinfoAddress = os.getNtp1AddressinfoAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNtp1Broadcast = os.postNtp1Broadcast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNtp1Burntoken = os.postNtp1Burntoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNtp1Issue = os.postNtp1Issue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNtp1Sendtoken = os.postNtp1Sendtoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNtp1StakeholdersTokenid = os.getNtp1StakeholdersTokenid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNtp1TokenidTokensymbol = os.getNtp1TokenidTokensymbol.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNtp1TokenmetadataTokenid = os.getNtp1TokenmetadataTokenid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNtp1TokenmetadataTokenidUtxo = os.getNtp1TokenmetadataTokenidUtxo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNtp1TransactioninfoTxid = os.getNtp1TransactioninfoTxid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
