import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCharactersIdFull = os.getCharactersIdFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharactersId = os.getCharactersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharactersIdAnime = os.getCharactersIdAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharactersIdManga = os.getCharactersIdManga.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharactersIdVoices = os.getCharactersIdVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharactersIdPictures = os.getCharactersIdPictures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharacters = os.getCharacters.handler(async ({ input }) => { throw new Error('Not implemented') })
