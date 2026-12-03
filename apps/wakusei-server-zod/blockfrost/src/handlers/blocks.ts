import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
    z.object({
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
  .input(z.object({ hash_or_number: z.string() }))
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
    z.object({
      hash_or_number: z.string(),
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
    z.object({
      hash_or_number: z.string(),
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
    z.object({
      slot_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      epoch_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      slot_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      hash_or_number: z.string(),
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
    z.object({
      hash_or_number: z.string(),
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
    z.object({
      hash_or_number: z.string(),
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
  .output(BlockContentAddressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
