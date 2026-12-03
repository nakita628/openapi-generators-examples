import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauth2DeviceApprove = os.postOauth2DeviceApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2DeviceUserCode = os.postOauth2DeviceUserCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2DeviceValidate = os.getOauth2DeviceValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2DeviceAuthorize = os.postOauth2DeviceAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauth2Introspect = os.postOauth2Introspect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2Token = os.postOauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2Userinfo = os.getOauth2Userinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
