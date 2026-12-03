import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBundleNotifications = os.getBundleNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBundleNotifications = os.postBundleNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBundleNotificationsId = os.getBundleNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBundleNotificationsId = os.deleteBundleNotificationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBundleNotificationsId = os.patchBundleNotificationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
