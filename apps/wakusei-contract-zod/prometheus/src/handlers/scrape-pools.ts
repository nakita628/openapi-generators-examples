import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScrapePools = os.getScrapePools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScrapePoolsConfig = os.getScrapePoolsConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
