import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1DevicesQuery = os.postV1DevicesQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DevicesReportStateAndNotification =
  os.postV1DevicesReportStateAndNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DevicesRequestSync = os.postV1DevicesRequestSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DevicesSync = os.postV1DevicesSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AgentUserId = os.deleteV1AgentUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
