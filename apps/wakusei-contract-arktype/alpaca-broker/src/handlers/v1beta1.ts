import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Acats = os.getV1beta1Acats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1AcatsAccountId = os.getV1beta1AcatsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1AcatsAccountId = os.postV1beta1AcatsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1AcatsAccountIdAcatsId = os.getV1beta1AcatsAccountIdAcatsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1AcatsAccountIdAcatsIdAssets =
  os.getV1beta1AcatsAccountIdAcatsIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1AcatsContrabrokers = os.getV1beta1AcatsContrabrokers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1LogosSymbol = os.getV1beta1LogosSymbol.handler(async ({ input }) => { throw new Error('Not implemented') })
