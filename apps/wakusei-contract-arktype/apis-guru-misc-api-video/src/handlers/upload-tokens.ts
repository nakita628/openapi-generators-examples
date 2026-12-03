import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUploadTokens = os.getUploadTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadTokens = os.postUploadTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUploadTokensUploadToken = os.getUploadTokensUploadToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUploadTokensUploadToken = os.deleteUploadTokensUploadToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
