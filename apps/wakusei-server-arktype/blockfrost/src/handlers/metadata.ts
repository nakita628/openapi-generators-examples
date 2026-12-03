import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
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
    type({
      label: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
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
    type({
      label: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(TxMetadataLabelCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
