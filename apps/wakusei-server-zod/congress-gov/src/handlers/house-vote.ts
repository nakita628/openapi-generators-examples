import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      session: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      session: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      ),
      voteNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      session: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      ),
      voteNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(HouseVoteMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
