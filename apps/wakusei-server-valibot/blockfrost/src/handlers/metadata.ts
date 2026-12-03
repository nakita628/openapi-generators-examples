import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      label: v.string(),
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
    v.object({
      label: v.string(),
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
  .output(TxMetadataLabelCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
