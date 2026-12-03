import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRelations = os.getRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRelations = os.postRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRelationsId = os.getRelationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRelationsId = os.deleteRelationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRelationsId = os.patchRelationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
