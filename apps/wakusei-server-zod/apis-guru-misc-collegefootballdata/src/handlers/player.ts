import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

export const getPlayerPortal = os
  .route({
    method: 'GET',
    path: '/player/portal',
    tags: ['players'],
    summary: 'Transfer portal by season',
    description: 'Transfer portal by season',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PortalPlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayerReturning = os
  .route({
    method: 'GET',
    path: '/player/returning',
    tags: ['players'],
    summary: 'Team returning production metrics',
    description: 'Returning production metrics',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2014),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(ReturningProductionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayerSearch = os
  .route({
    method: 'GET',
    path: '/player/search',
    tags: ['players'],
    summary: 'Search for player information',
    description: 'Search for players',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      searchTerm: z.string(),
      position: z.string().exactOptional(),
      team: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PlayerSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayerUsage = os
  .route({
    method: 'GET',
    path: '/player/usage',
    tags: ['players'],
    summary: 'Player usage metrics broken down by season',
    description: 'Player usage metrics by season',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2013),
        )
        .default(2022),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      position: z.string().exactOptional(),
      playerId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      excludeGarbageTime: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(PlayerUsageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
