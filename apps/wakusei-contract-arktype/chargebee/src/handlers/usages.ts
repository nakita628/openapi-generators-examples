import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsagesPdf = os.postUsagesPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsages = os.getUsages.handler(async ({ input }) => { throw new Error('Not implemented') })
