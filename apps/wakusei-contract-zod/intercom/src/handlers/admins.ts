import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAdminsAdminIdAway = os.putAdminsAdminIdAway.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminsActivityLogs = os.getAdminsActivityLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminsActivityLogsSearch = os.postAdminsActivityLogsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminsActivityLogEventTypes = os.getAdminsActivityLogEventTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdmins = os.getAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminsAdminId = os.getAdminsAdminId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminsRemove = os.deleteAdminsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
