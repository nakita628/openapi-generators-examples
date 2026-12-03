import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPeopleIdFull = os.getPeopleIdFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleId = os.getPeopleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdAnime = os.getPeopleIdAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdVoices = os.getPeopleIdVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdManga = os.getPeopleIdManga.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdPictures = os.getPeopleIdPictures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeople = os.getPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
