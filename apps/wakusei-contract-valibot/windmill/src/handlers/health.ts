import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHealthStatus = os.getHealthStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHealthDetailed = os.getHealthDetailed.handler(async ({ input }) => { throw new Error('Not implemented') })
