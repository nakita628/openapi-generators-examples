import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  CommitteePrintSchema,
} from '../components'

export const getCommitteePrint = os
  .route({
    method: 'GET',
    path: '/committee-print',
    tags: ['committee-print'],
    summary: 'Returns a list of committee prints.',
    description: 'Returns a list of committee prints.',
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
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteePrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongress = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}',
    tags: ['committee-print'],
    summary: 'Returns a list of committee prints filtered by the specified congress.',
    description: 'Returns a list of committee prints filtered by the specified congress.',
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
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteePrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongressChamber = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}/{chamber}',
    tags: ['committee-print'],
    summary: 'Returns a list of committee prints filtered by the specified congress and chamber.',
    description:
      'Returns a list of committee prints filtered by the specified congress and chamber.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      chamber: z.enum(['house', 'senate', 'joint']),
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
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteePrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongressChamberJacketNumber = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}/{chamber}/{jacketNumber}',
    tags: ['committee-print'],
    summary: 'Returns detailed information for a specified committee print.',
    description: 'Returns detailed information for a specified committee print.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      chamber: z.enum(['house', 'senate', 'joint']),
      jacketNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(CommitteePrintDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongressChamberJacketNumberText = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}/{chamber}/{jacketNumber}/text',
    tags: ['committee-print'],
    summary: 'Returns the list of texts for a specified committee print.',
    description: 'Returns the list of texts for a specified committee print.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      chamber: z.enum(['house', 'senate', 'joint']),
      jacketNumber: z.preprocess(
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
  .output(CommitteePrintDetailTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
