import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBounces = os.getBounces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBounces = os.deleteBounces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBouncesId = os.getBouncesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBouncesId = os.deleteBouncesId.handler(async ({ input }) => { throw new Error('Not implemented') })
