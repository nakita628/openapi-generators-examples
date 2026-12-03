import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatalogs = os.getCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogs = os.postCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsName = os.getCatalogsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCatalogsName = os.deleteCatalogsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCatalogsName = os.patchCatalogsName.handler(async ({ input }) => { throw new Error('Not implemented') })
