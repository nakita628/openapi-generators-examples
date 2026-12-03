import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuoteVersionsLagoId = os.getQuoteVersionsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteVersionsLagoIdApprove = os.postQuoteVersionsLagoIdApprove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuoteVersionsLagoIdVoid = os.postQuoteVersionsLagoIdVoid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuoteVersionsLagoIdClone = os.postQuoteVersionsLagoIdClone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
