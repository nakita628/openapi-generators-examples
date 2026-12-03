import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationProfiles = os.getNotificationProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationProfiles = os.postNotificationProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationProfilesId = os.getNotificationProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationProfilesId = os.deleteNotificationProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNotificationProfilesId = os.patchNotificationProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
