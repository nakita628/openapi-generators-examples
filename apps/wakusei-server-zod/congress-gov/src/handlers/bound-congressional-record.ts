import { os } from '@orpc/server'
import * as z from 'zod'
import { BoundCongressionalRecord2Schema } from '../components'

export const getBoundCongressionalRecord = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoundCongressionalRecordYear = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record/{year}',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoundCongressionalRecordYearMonth = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record/{year}/{month}',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      month: z.preprocess(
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoundCongressionalRecordYearMonthDay = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record/{year}/{month}/{day}',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      month: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      day: z.preprocess(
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
