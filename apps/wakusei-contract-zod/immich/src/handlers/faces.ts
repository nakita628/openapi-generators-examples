import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFaces = os.getFaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaces = os.postFaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFacesId = os.putFacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFacesId = os.deleteFacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
