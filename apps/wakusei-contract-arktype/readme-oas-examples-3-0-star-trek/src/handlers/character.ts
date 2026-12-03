import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCharacter = os.getCharacter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharacterSearch = os.getCharacterSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCharacterSearch = os.postCharacterSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
