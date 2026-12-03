import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpacecraft = os.getSpacecraft.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacecraftSearch = os.getSpacecraftSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacecraftSearch = os.postSpacecraftSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
