import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchedules = os.getSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchedules = os.postSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchedulesId = os.getSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSchedulesId = os.putSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSchedulesId = os.deleteSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchedulesIdAuditRecords = os.getSchedulesIdAuditRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSchedulesIdOverrides = os.getSchedulesIdOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchedulesIdOverrides = os.postSchedulesIdOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSchedulesIdOverridesOverrideId = os.deleteSchedulesIdOverridesOverrideId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSchedulesIdUsers = os.getSchedulesIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchedulesPreview = os.postSchedulesPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
