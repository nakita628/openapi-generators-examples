import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauth2AccessTokens = os.getOauth2AccessTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2AccessTokensId = os.getOauth2AccessTokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauth2AccessTokensId = os.deleteOauth2AccessTokensId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2AccessTokensIdUsedBy = os.getOauth2AccessTokensIdUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2AuthorizationCodes = os.getOauth2AuthorizationCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2AuthorizationCodesId = os.getOauth2AuthorizationCodesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOauth2AuthorizationCodesId = os.deleteOauth2AuthorizationCodesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2AuthorizationCodesIdUsedBy = os.getOauth2AuthorizationCodesIdUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2RefreshTokens = os.getOauth2RefreshTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2RefreshTokensId = os.getOauth2RefreshTokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauth2RefreshTokensId = os.deleteOauth2RefreshTokensId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2RefreshTokensIdUsedBy = os.getOauth2RefreshTokensIdUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
