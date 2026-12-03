import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSdfSpriteSourceIdsJson = os.getSdfSpriteSourceIdsJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSdfSpriteSourceIdsPng = os.getSdfSpriteSourceIdsPng.handler(async ({ input }) => { throw new Error('Not implemented') })
