import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1NameGenerateAccessToken = os.postV1NameGenerateAccessToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameGenerateIdToken = os.postV1NameGenerateIdToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameSignBlob = os.postV1NameSignBlob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameSignJwt = os.postV1NameSignJwt.handler(async ({ input }) => { throw new Error('Not implemented') })
