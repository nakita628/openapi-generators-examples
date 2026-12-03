import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Metrics = os.postV1Metrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Traces = os.postV1Traces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Logs = os.postV1Logs.handler(async ({ input }) => { throw new Error('Not implemented') })
