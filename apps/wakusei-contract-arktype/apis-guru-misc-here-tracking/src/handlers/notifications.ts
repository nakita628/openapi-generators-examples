import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationsV3Health = os.getNotificationsV3Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsV3RegistrationChannelId =
  os.getNotificationsV3RegistrationChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsV3RegistrationChannelId =
  os.putNotificationsV3RegistrationChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotificationsV3RegistrationChannelId =
  os.deleteNotificationsV3RegistrationChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsV3Registrations = os.getNotificationsV3Registrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsV3Registrations = os.postNotificationsV3Registrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationsV3Registrations = os.deleteNotificationsV3Registrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsV3Version = os.getNotificationsV3Version.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
