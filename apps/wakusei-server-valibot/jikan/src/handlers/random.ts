import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

export const getRandomAnime = os
  .route({
    method: 'GET',
    path: '/random/anime',
    tags: ['random'],
    successDescription: 'Returns a random anime resource',
  })
  .output(v.partial(v.object({ data: AnimeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomManga = os
  .route({
    method: 'GET',
    path: '/random/manga',
    tags: ['random'],
    successDescription: 'Returns a random manga resource',
  })
  .output(v.partial(v.object({ data: MangaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomCharacters = os
  .route({
    method: 'GET',
    path: '/random/characters',
    tags: ['random'],
    successDescription: 'Returns a random character resource',
  })
  .output(v.partial(v.object({ data: CharacterSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomPeople = os
  .route({
    method: 'GET',
    path: '/random/people',
    tags: ['random'],
    successDescription: 'Returns a random person resource',
  })
  .output(v.partial(v.object({ data: PersonSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomUsers = os
  .route({
    method: 'GET',
    path: '/random/users',
    tags: ['random'],
    successDescription: 'Returns a random user profile resource',
  })
  .output(v.partial(v.object({ data: UserProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
