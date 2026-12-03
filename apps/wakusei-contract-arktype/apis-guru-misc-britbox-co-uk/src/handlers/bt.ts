import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBtPlanToken = os.getBtPlanToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBtPlans = os.getBtPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBtTokenAssign = os.postBtTokenAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBtTokenValidate = os.getBtTokenValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
