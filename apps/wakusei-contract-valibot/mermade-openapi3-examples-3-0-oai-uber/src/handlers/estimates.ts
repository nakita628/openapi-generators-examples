import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEstimatesPrice = os.getEstimatesPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEstimatesTime = os.getEstimatesTime.handler(async ({ input }) => { throw new Error('Not implemented') })
