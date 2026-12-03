import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayRuns = os.getPayRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayRuns = os.postPayRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPayRunsPayRunID = os.getPayRunsPayRunID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayRunsPayRunID = os.postPayRunsPayRunID.handler(async ({ input }) => { throw new Error('Not implemented') })
