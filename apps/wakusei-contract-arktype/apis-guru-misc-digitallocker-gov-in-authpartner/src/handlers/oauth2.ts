import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauth21Authorize = os.getOauth21Authorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth21Code = os.postOauth21Code.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth21FileUpload = os.postOauth21FileUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth21FileUri = os.getOauth21FileUri.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth21Files = os.getOauth21Files.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth21FilesIssued = os.getOauth21FilesIssued.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth21FilesId = os.getOauth21FilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth21PullDoctype = os.postOauth21PullDoctype.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth21PullIssuers = os.postOauth21PullIssuers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth21PullParameters = os.postOauth21PullParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauth21PullPulldocument = os.postOauth21PullPulldocument.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauth21Revoke = os.postOauth21Revoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth21Token = os.postOauth21Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth21User = os.getOauth21User.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth21XmlUri = os.getOauth21XmlUri.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth22FilesIssued = os.getOauth22FilesIssued.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth22XmlEaadhaar = os.getOauth22XmlEaadhaar.handler(async ({ input }) => { throw new Error('Not implemented') })
