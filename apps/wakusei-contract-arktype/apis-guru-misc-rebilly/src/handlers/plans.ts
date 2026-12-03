import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlans = os.getPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlans = os.postPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlansId = os.getPlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPlansId = os.putPlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansId = os.deletePlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
