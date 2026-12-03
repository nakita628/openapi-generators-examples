import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBrowsersStats = os.getBrowsersStats.handler(async ({ input }) => { throw new Error('Not implemented') })
