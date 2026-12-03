import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutMetricAlarm = os.getActionPutMetricAlarm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutMetricAlarm = os.postActionPutMetricAlarm.handler(async ({ input }) => { throw new Error('Not implemented') })
