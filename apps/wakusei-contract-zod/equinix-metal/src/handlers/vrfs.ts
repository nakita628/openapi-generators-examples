import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVrfsId = os.getVrfsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVrfsId = os.putVrfsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVrfsId = os.deleteVrfsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVrfsIdIps = os.getVrfsIdIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVrfsVrfIdIpsId = os.getVrfsVrfIdIpsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVrfsIdRoutes = os.getVrfsIdRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVrfsIdRoutes = os.postVrfsIdRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
