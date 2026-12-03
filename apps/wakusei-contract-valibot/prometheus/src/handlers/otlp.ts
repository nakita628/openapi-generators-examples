import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOtlpV1Metrics = os.postOtlpV1Metrics.handler(async ({ input }) => { throw new Error('Not implemented') })
