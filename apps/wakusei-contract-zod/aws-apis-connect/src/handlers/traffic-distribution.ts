import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrafficDistributionId = os.getTrafficDistributionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTrafficDistributionId = os.putTrafficDistributionId.handler(async ({ input }) => { throw new Error('Not implemented') })
