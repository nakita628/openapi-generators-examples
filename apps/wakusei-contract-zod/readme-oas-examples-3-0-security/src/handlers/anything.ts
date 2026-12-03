import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnythingApiKey = os.getAnythingApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingApiKey = os.postAnythingApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingApiKey = os.putAnythingApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingBasic = os.postAnythingBasic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingBearer = os.postAnythingBearer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingBearer = os.putAnythingBearer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingOauth2 = os.getAnythingOauth2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingOauth2 = os.postAnythingOauth2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingOauth2 = os.putAnythingOauth2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnythingOauth2 = os.deleteAnythingOauth2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAnythingOauth2 = os.patchAnythingOauth2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingOpenIdConnect = os.postAnythingOpenIdConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingNoAuth = os.postAnythingNoAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingOptionalAuth = os.getAnythingOptionalAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
