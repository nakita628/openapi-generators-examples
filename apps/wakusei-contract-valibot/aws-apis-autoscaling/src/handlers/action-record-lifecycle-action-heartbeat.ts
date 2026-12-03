import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRecordLifecycleActionHeartbeat =
  os.getActionRecordLifecycleActionHeartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRecordLifecycleActionHeartbeat =
  os.postActionRecordLifecycleActionHeartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
