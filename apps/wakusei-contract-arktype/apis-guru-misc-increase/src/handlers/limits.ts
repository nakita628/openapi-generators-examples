import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLimits = os.getLimits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLimits = os.postLimits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLimitsLimitId = os.getLimitsLimitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLimitsLimitId = os.patchLimitsLimitId.handler(async ({ input }) => { throw new Error('Not implemented') })
