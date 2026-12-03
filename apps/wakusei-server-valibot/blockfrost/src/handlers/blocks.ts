import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BlockContentAddressesSchema,
  BlockContentArraySchema,
  BlockContentSchema,
  BlockContentTxsCborSchema,
  BlockContentTxsSchema,
} from '../components'

export const getBlocksLatest = os
  .route({
    method: 'GET',
    path: '/blocks/latest',
    tags: ['Cardano » Blocks'],
    summary: 'Latest block',
    description:
      'Return the latest block available to the backends, also known as the\ntip of the blockchain.\n',
    successDescription: 'Return the contents of the block',
  })
  .output(BlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksLatestTxs = os
  .route({
    method: 'GET',
    path: '/blocks/latest/txs',
    tags: ['Cardano » Blocks'],
    summary: 'Latest block transactions',
    description: 'Return the transactions within the latest block.',
    successDescription: 'Return the contents of the block',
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
  .output(BlockContentTxsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksLatestTxsCbor = os
  .route({
    method: 'GET',
    path: '/blocks/latest/txs/cbor',
    tags: ['Cardano » Blocks'],
    summary: 'Latest block transactions with CBOR data',
    description: 'Return the transactions within the latest block, including CBOR representations.',
    successDescription: 'Return the contents of the block with CBOR data',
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
  .output(BlockContentTxsCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksHashOrNumber = os
  .route({
    method: 'GET',
    path: '/blocks/{hash_or_number}',
    tags: ['Cardano » Blocks'],
    summary: 'Specific block',
    description: 'Return the content of a requested block.\n',
    successDescription: 'Return the contents of the block',
  })
  .input(v.object({ hash_or_number: v.string() }))
  .output(BlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksHashOrNumberNext = os
  .route({
    method: 'GET',
    path: '/blocks/{hash_or_number}/next',
    tags: ['Cardano » Blocks'],
    summary: 'Listing of next blocks',
    description: 'Return the list of blocks following a specific block.\n',
    successDescription: 'Return the contents of the block',
  })
  .input(
    v.object({
      hash_or_number: v.string(),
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
  .output(BlockContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksHashOrNumberPrevious = os
  .route({
    method: 'GET',
    path: '/blocks/{hash_or_number}/previous',
    tags: ['Cardano » Blocks'],
    summary: 'Listing of previous blocks',
    description: 'Return the list of blocks preceding a specific block.\n',
    successDescription: 'Return the contents of the block',
  })
  .input(
    v.object({
      hash_or_number: v.string(),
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
  .output(BlockContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksSlotSlotNumber = os
  .route({
    method: 'GET',
    path: '/blocks/slot/{slot_number}',
    tags: ['Cardano » Blocks'],
    summary: 'Specific block in a slot',
    description: 'Return the content of a requested block for a specific slot.\n',
    successDescription: 'Return the contents of the block',
  })
  .input(
    v.object({
      slot_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksEpochEpochNumberSlotSlotNumber = os
  .route({
    method: 'GET',
    path: '/blocks/epoch/{epoch_number}/slot/{slot_number}',
    tags: ['Cardano » Blocks'],
    summary: 'Specific block in a slot in an epoch',
    description: 'Return the content of a requested block for a specific slot in an epoch.\n',
    successDescription: 'Return the contents of the block',
  })
  .input(
    v.object({
      epoch_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      slot_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksHashOrNumberTxs = os
  .route({
    method: 'GET',
    path: '/blocks/{hash_or_number}/txs',
    tags: ['Cardano » Blocks'],
    summary: 'Block transactions',
    description: 'Return the transactions within the block.',
    successDescription: 'Return the contents of the block',
  })
  .input(
    v.object({
      hash_or_number: v.string(),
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
  .output(BlockContentTxsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksHashOrNumberTxsCbor = os
  .route({
    method: 'GET',
    path: '/blocks/{hash_or_number}/txs/cbor',
    tags: ['Cardano » Blocks'],
    summary: 'Block transactions with CBOR data',
    description: 'Return the transactions within the block, including CBOR representations.',
    successDescription: 'Return the contents of the block with CBOR data',
  })
  .input(
    v.object({
      hash_or_number: v.string(),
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
  .output(BlockContentTxsCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocksHashOrNumberAddresses = os
  .route({
    method: 'GET',
    path: '/blocks/{hash_or_number}/addresses',
    tags: ['Cardano » Blocks'],
    summary: 'Addresses affected in a specific block',
    description:
      'Return list of addresses affected in the specified block with additional information, sorted by the bech32 address, ascending.',
    successDescription: 'Return the contents of the block',
  })
  .input(
    v.object({
      hash_or_number: v.string(),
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
  .output(BlockContentAddressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
