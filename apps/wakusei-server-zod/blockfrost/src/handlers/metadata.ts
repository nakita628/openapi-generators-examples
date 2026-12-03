import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TxMetadataLabelCborSchema,
  TxMetadataLabelJsonSchema,
  TxMetadataLabelsSchema,
} from '../components'

export const getMetadataTxsLabels = os
  .route({
    method: 'GET',
    path: '/metadata/txs/labels',
    tags: ['Cardano » Metadata'],
    summary: 'Transaction metadata labels',
    description: 'List of all used transaction metadata labels.\n',
    successDescription: 'Return the account metadata content in CBOR',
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
  .output(TxMetadataLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTxsLabelsLabel = os
  .route({
    method: 'GET',
    path: '/metadata/txs/labels/{label}',
    tags: ['Cardano » Metadata'],
    summary: 'Transaction metadata content in JSON',
    description: 'Transaction metadata per label.',
    successDescription: 'Return the account metadata content',
  })
  .input(
    z.object({
      label: z.string(),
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
  .output(TxMetadataLabelJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTxsLabelsLabelCbor = os
  .route({
    method: 'GET',
    path: '/metadata/txs/labels/{label}/cbor',
    tags: ['Cardano » Metadata'],
    summary: 'Transaction metadata content in CBOR',
    description: 'Transaction metadata per label.',
    successDescription: 'Return the account metadata content in CBOR',
  })
  .input(
    z.object({
      label: z.string(),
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
  .output(TxMetadataLabelCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
