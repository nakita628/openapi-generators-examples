import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserMe = os.getUserMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserMeNotificationSettingsOrgOrgId =
  os.getUserMeNotificationSettingsOrgOrgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserMeNotificationSettingsOrgOrgId =
  os.putUserMeNotificationSettingsOrgOrgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserMeNotificationSettingsOrgOrgIdProjectProjectId =
  os.getUserMeNotificationSettingsOrgOrgIdProjectProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserMeNotificationSettingsOrgOrgIdProjectProjectId =
  os.putUserMeNotificationSettingsOrgOrgIdProjectProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserId = os.getUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
