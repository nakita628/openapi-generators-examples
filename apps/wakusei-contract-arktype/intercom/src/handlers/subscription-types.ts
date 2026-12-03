import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptionTypes = os.getSubscriptionTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionTypesId = os.getSubscriptionTypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
