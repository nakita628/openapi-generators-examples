import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpriteSourceIdsJson = os.getSpriteSourceIdsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpriteSourceIdsPng = os.getSpriteSourceIdsPng.handler(async ({ input }) => { throw new Error('Not implemented') })
