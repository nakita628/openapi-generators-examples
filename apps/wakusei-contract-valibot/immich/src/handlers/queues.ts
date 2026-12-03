import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueues = os.getQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesName = os.getQueuesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQueuesName = os.putQueuesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesNameJobs = os.getQueuesNameJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueuesNameJobs = os.deleteQueuesNameJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
