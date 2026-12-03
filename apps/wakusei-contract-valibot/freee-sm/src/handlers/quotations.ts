import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotations = os.getQuotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotations = os.postQuotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotationsId = os.getQuotationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchQuotationsId = os.patchQuotationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuotationsIdQuotationStatus = os.putQuotationsIdQuotationStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuotationsIdCancellation = os.postQuotationsIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
