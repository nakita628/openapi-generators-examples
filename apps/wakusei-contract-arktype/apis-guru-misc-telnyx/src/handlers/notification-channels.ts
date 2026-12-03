import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationChannels = os.getNotificationChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationChannels = os.postNotificationChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationChannelsId = os.getNotificationChannelsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationChannelsId = os.deleteNotificationChannelsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNotificationChannelsId = os.patchNotificationChannelsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
