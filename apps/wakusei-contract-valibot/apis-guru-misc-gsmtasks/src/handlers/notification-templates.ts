import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationTemplates = os.getNotificationTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationTemplates = os.postNotificationTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationTemplatesId = os.getNotificationTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationTemplatesId = os.putNotificationTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationTemplatesId = os.deleteNotificationTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNotificationTemplatesId = os.patchNotificationTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationTemplatesIdRender = os.postNotificationTemplatesIdRender.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
