import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRandomAnime = os.getRandomAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRandomManga = os.getRandomManga.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRandomCharacters = os.getRandomCharacters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRandomPeople = os.getRandomPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRandomUsers = os.getRandomUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
