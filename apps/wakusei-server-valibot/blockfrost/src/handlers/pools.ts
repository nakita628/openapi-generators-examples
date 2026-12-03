import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyObjectSchema,
  PoolBlocksSchema,
  PoolDelegatorsSchema,
  PoolHistorySchema,
  PoolListExtendedSchema,
  PoolListRetireSchema,
  PoolListSchema,
  PoolMetadataSchema,
  PoolRelaysSchema,
  PoolSchema,
  PoolUpdatesSchema,
  PoolVotesSchema,
} from '../components'

export const getPools = os
  .route({
    method: 'GET',
    path: '/pools',
    tags: ['Cardano » Pools'],
    summary: 'List of stake pools',
    description: 'List of registered stake pools.',
    successDescription: 'Return the list of pools.',
  })
  .input(
    v.object({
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
  .output(PoolListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsExtended = os
  .route({
    method: 'GET',
    path: '/pools/extended',
    tags: ['Cardano » Pools'],
    summary: 'List of stake pools with additional information',
    description: 'List of registered stake pools with additional information.',
    successDescription: 'Return the list of pools.',
  })
  .input(
    v.object({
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
  .output(PoolListExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsRetired = os
  .route({
    method: 'GET',
    path: '/pools/retired',
    tags: ['Cardano » Pools'],
    summary: 'List of retired stake pools',
    description: 'List of already retired pools.',
    successDescription: 'Return the pool information content',
  })
  .input(
    v.object({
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
  .output(PoolListRetireSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsRetiring = os
  .route({
    method: 'GET',
    path: '/pools/retiring',
    tags: ['Cardano » Pools'],
    summary: 'List of retiring stake pools',
    description: 'List of stake pools retiring in the upcoming epochs',
    successDescription: 'Return the pool information content',
  })
  .input(
    v.object({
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
  .output(PoolListRetireSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolId = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}',
    tags: ['Cardano » Pools'],
    summary: 'Specific stake pool',
    description: 'Pool information.',
    successDescription: 'Return the pool information content',
  })
  .input(v.object({ pool_id: v.string() }))
  .output(PoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdHistory = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/history',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool history',
    description: 'History of stake pool parameters over epochs.\n',
    successDescription: 'Return the pool information content.',
  })
  .input(
    v.object({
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
  .output(PoolHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdMetadata = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/metadata',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool metadata',
    description: 'Stake pool registration metadata.\n',
    successDescription: 'Return the pool metadata content.',
  })
  .input(v.object({ pool_id: v.string() }))
  .output(v.union([PoolMetadataSchema, EmptyObjectSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdRelays = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/relays',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool relays',
    description: 'Relays of a stake pool.',
    successDescription: 'Return the pool relays information content.',
  })
  .input(v.object({ pool_id: v.string() }))
  .output(PoolRelaysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdDelegators = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/delegators',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool delegators',
    description: 'List of current stake pools delegators.',
    successDescription: 'Return the pool delegations.',
  })
  .input(
    v.object({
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
  .output(PoolDelegatorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdBlocks = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/blocks',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool blocks',
    description: 'List of stake pools blocks.',
    successDescription: 'Return the pool block list',
  })
  .input(
    v.object({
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
  .output(PoolBlocksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdUpdates = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/updates',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool updates',
    description: 'List of certificate updates to the stake pool.',
    successDescription: 'Return the pool updates history',
  })
  .input(
    v.object({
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
  .output(PoolUpdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolIdVotes = os
  .route({
    method: 'GET',
    path: '/pools/{pool_id}/votes',
    tags: ['Cardano » Pools'],
    summary: 'Stake pool votes',
    description: 'History of stake pools votes.',
    successDescription: 'Return the pool votes.',
  })
  .input(
    v.object({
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
  .output(PoolVotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
