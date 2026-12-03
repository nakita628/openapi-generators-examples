import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchMetricNames = os.getSearchMetricNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchMetricNames = os.postSearchMetricNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchLabelNames = os.getSearchLabelNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchLabelNames = os.postSearchLabelNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchLabelValues = os.getSearchLabelValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchLabelValues = os.postSearchLabelValues.handler(async ({ input }) => { throw new Error('Not implemented') })
