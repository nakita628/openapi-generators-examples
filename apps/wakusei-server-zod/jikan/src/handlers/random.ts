import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ data: AnimeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomManga = os
  .route({
    method: 'GET',
    path: '/random/manga',
    tags: ['random'],
    successDescription: 'Returns a random manga resource',
  })
  .output(z.object({ data: MangaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomCharacters = os
  .route({
    method: 'GET',
    path: '/random/characters',
    tags: ['random'],
    successDescription: 'Returns a random character resource',
  })
  .output(z.object({ data: CharacterSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomPeople = os
  .route({
    method: 'GET',
    path: '/random/people',
    tags: ['random'],
    successDescription: 'Returns a random person resource',
  })
  .output(z.object({ data: PersonSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRandomUsers = os
  .route({
    method: 'GET',
    path: '/random/users',
    tags: ['random'],
    successDescription: 'Returns a random user profile resource',
  })
  .output(z.object({ data: UserProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
