import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeviceDeviceId = os.getDeviceDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeviceDeviceId = os.deleteDeviceDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceDeviceIdExpire = os.postDeviceDeviceIdExpire.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeviceDeviceIdRoutes = os.getDeviceDeviceIdRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceDeviceIdRoutes = os.postDeviceDeviceIdRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceDeviceIdAuthorized = os.postDeviceDeviceIdAuthorized.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeviceDeviceIdName = os.postDeviceDeviceIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceDeviceIdTags = os.postDeviceDeviceIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceDeviceIdKey = os.postDeviceDeviceIdKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceDeviceIdIp = os.postDeviceDeviceIdIp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeviceDeviceIdAttributes = os.getDeviceDeviceIdAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeviceDeviceIdAttributesAttributeKey =
  os.postDeviceDeviceIdAttributesAttributeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeviceDeviceIdAttributesAttributeKey =
  os.deleteDeviceDeviceIdAttributesAttributeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeviceDeviceIdDeviceInvites = os.getDeviceDeviceIdDeviceInvites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeviceDeviceIdDeviceInvites = os.postDeviceDeviceIdDeviceInvites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
