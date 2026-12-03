import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pool_id: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pool_id: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EpochParamContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
