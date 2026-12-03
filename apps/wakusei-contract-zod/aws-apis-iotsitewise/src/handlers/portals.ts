import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPortals = os.getPortals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortals = os.postPortals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortalsPortalId = os.getPortalsPortalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPortalsPortalId = os.putPortalsPortalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePortalsPortalId = os.deletePortalsPortalId.handler(async ({ input }) => { throw new Error('Not implemented') })
