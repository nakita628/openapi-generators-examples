import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBusinesses = os.getBusinesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinesses = os.postBusinesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessesId = os.getBusinessesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBusinessesId = os.patchBusinessesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessesIdCancellation = os.postBusinessesIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessesIdClose = os.postBusinessesIdClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessesIdReopen = os.postBusinessesIdReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
