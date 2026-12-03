import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMaterial = os.getMaterial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMaterialSearch = os.getMaterialSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMaterialSearch = os.postMaterialSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
