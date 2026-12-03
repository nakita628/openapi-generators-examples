import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillingEntities = os.getBillingEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingEntities = os.postBillingEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingEntitiesCode = os.getBillingEntitiesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBillingEntitiesCode = os.putBillingEntitiesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
