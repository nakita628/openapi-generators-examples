import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServicePlans = os.getServicePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicePlansId = os.getServicePlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
