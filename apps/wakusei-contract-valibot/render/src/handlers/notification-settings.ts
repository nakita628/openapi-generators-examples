import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationSettingsOwnersOwnerId = os.getNotificationSettingsOwnersOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNotificationSettingsOwnersOwnerId =
  os.patchNotificationSettingsOwnersOwnerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationSettingsOverrides = os.getNotificationSettingsOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationSettingsOverridesServicesServiceId =
  os.getNotificationSettingsOverridesServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNotificationSettingsOverridesServicesServiceId =
  os.patchNotificationSettingsOverridesServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
