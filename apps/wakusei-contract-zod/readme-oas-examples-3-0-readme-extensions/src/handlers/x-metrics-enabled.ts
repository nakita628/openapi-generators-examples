import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXMetricsEnabled = os.postXMetricsEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchXMetricsEnabled = os.patchXMetricsEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
