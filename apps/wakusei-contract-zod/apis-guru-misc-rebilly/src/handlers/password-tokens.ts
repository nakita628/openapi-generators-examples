import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPasswordTokens = os.getPasswordTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPasswordTokens = os.postPasswordTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPasswordTokensId = os.getPasswordTokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePasswordTokensId = os.deletePasswordTokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
