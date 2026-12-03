import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogs = os.getLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsSchemas = os.getLogsSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsTypes = os.getLogsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsGroupsGroupIdEvents = os.getLogsGroupsGroupIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLogsEventTimeAndId = os.getLogsEventTimeAndId.handler(async ({ input }) => { throw new Error('Not implemented') })
