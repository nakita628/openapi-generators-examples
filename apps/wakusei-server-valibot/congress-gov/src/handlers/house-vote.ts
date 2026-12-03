import { os } from '@orpc/server'
import * as v from 'valibot'
import { HouseVoteMembersSchema, HouseVoteNumberSchema, HouseVoteSchema } from '../components'

export const getHouseVote = os
  .route({
    method: 'GET',
    path: '/house-vote',
    tags: ['house-vote'],
    summary:
      'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
    description:
      'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(HouseVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongress = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}',
    tags: ['house-vote'],
    summary:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
    description:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(HouseVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongressSession = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}/{session}',
    tags: ['house-vote'],
    summary:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
    description:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      session: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2)]),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(HouseVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongressSessionVoteNumber = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}/{session}/{voteNumber}',
    tags: ['house-vote'],
    summary:
      'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    description:
      'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      session: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2)]),
      ),
      voteNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(HouseVoteNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongressSessionVoteNumberMembers = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}/{session}/{voteNumber}/members',
    tags: ['house-vote'],
    summary:
      'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    description:
      'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      session: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2)]),
      ),
      voteNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(HouseVoteMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
