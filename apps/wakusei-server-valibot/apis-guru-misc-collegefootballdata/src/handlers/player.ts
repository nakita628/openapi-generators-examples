import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(PortalPlayerSchema))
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2014 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2014),
        ),
      ),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(ReturningProductionSchema))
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
    v.object({
      searchTerm: v.string(),
      position: v.optional(v.string()),
      team: v.optional(v.string()),
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
      ),
    }),
  )
  .output(v.array(PlayerSearchResultSchema))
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
    v.object({
      year: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
          '2022',
        ),
        v.metadata({ default: 2022 }),
      ),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      position: v.optional(v.string()),
      playerId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(PlayerUsageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
