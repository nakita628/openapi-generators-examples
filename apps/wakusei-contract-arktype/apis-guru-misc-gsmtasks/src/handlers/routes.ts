import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoutes = os.getRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoutes = os.postRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoutesId = os.getRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRoutesId = os.putRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRoutesId = os.deleteRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoutesId = os.patchRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
