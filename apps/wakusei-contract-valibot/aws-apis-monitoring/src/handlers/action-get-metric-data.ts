import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetMetricData = os.getActionGetMetricData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetMetricData = os.postActionGetMetricData.handler(async ({ input }) => { throw new Error('Not implemented') })
