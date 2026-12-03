import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAllowedOrigins = os.getMeAllowedOrigins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAllowedOrigins = os.postMeAllowedOrigins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAllowedOriginsOriginId = os.getMeAllowedOriginsOriginId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeAllowedOriginsOriginId = os.deleteMeAllowedOriginsOriginId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeGenerateClientKey = os.postMeGenerateClientKey.handler(async ({ input }) => { throw new Error('Not implemented') })
