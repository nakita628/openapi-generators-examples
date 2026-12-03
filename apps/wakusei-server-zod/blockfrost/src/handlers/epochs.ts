import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EpochBlockContentSchema,
  EpochContentArraySchema,
  EpochContentSchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
} from '../components'

export const getEpochsLatest = os
  .route({
    method: 'GET',
    path: '/epochs/latest',
    tags: ['Cardano » Epochs'],
    summary: 'Latest epoch',
    description: 'Return the information about the latest, therefore current, epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .output(EpochContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsLatestParameters = os
  .route({
    method: 'GET',
    path: '/epochs/latest/parameters',
    tags: ['Cardano » Epochs'],
    summary: 'Latest epoch protocol parameters',
    description: 'Return the protocol parameters for the latest epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .output(EpochParamContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumber = os
  .route({
    method: 'GET',
    path: '/epochs/{number}',
    tags: ['Cardano » Epochs'],
    summary: 'Specific epoch',
    description: 'Return the content of the requested epoch.',
    successDescription: 'Return the epoch data.',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EpochContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberNext = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/next',
    tags: ['Cardano » Epochs'],
    summary: 'Listing of next epochs',
    description: 'Return the list of epochs following a specific epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(EpochContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberPrevious = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/previous',
    tags: ['Cardano » Epochs'],
    summary: 'Listing of previous epochs',
    description: 'Return the list of epochs preceding a specific epoch.',
    successDescription: 'Return the epoch data',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(EpochContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberStakes = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/stakes',
    tags: ['Cardano » Epochs'],
    summary: 'Stake distribution',
    description: 'Return the active stake distribution for the specified epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(EpochStakeContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberStakesPoolId = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/stakes/{pool_id}',
    tags: ['Cardano » Epochs'],
    summary: 'Stake distribution by pool',
    description: 'Return the active stake distribution for the epoch specified by stake pool.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pool_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(EpochStakePoolContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberBlocks = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/blocks',
    tags: ['Cardano » Epochs'],
    summary: 'Block distribution',
    description: 'Return the blocks minted for the epoch specified.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(EpochBlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberBlocksPoolId = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/blocks/{pool_id}',
    tags: ['Cardano » Epochs'],
    summary: 'Block distribution by pool',
    description: 'Return the block minted for the epoch specified by stake pool.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pool_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(EpochBlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberParameters = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/parameters',
    tags: ['Cardano » Epochs'],
    summary: 'Protocol parameters',
    description: 'Return the protocol parameters for the epoch specified.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EpochParamContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
