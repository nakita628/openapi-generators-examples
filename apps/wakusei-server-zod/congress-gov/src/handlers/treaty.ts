import { os } from '@orpc/server'
import * as z from 'zod'
import {
  Treaty2Schema,
  TreatyActionsSchema,
  TreatyCommitteesSchema,
  TreatyDetailSchema,
} from '../components'

export const getTreaty = os
  .route({
    method: 'GET',
    path: '/treaty',
    tags: ['treaty'],
    summary: 'Returns a list of treaties sorted by date of last update.',
    description: 'Returns a list of treaties sorted by date of last update.',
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
  .output(Treaty2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTreatyCongress = os
  .route({
    method: 'GET',
    path: '/treaty/{congress}',
    tags: ['treaty'],
    summary:
      'Returns a list of treaties for the specified congress, sorted by date of last update.',
    description:
      'Returns a list of treaties for the specified congress, sorted by date of last update.',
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
  .output(Treaty2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTreatyCongressTreatyNumber = os
  .route({
    method: 'GET',
    path: '/treaty/{congress}/{treatyNumber}',
    tags: ['treaty'],
    summary: 'Returns detailed information for a specified treaty.',
    description: 'Returns detailed information for a specified treaty.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      treatyNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(TreatyDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTreatyCongressTreatyNumberTreatySuffix = os
  .route({
    method: 'GET',
    path: '/treaty/{congress}/{treatyNumber}/{treatySuffix}',
    tags: ['treaty'],
    summary: 'Returns detailed information for a specified partitioned treaty.',
    description: 'Returns detailed information for a specified partitioned treaty.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      treatyNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      treatySuffix: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(TreatyDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTreatyCongressTreatyNumberActions = os
  .route({
    method: 'GET',
    path: '/treaty/{congress}/{treatyNumber}/actions',
    tags: ['treaty'],
    summary: 'Returns the list of actions on a specified treaty.',
    description: 'Returns the list of actions on a specified treaty.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      treatyNumber: z.preprocess(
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
  .output(TreatyActionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTreatyCongressTreatyNumberTreatySuffixActions = os
  .route({
    method: 'GET',
    path: '/treaty/{congress}/{treatyNumber}/{treatySuffix}/actions',
    tags: ['treaty'],
    summary: 'Returns the list of actions on a specified partitioned treaty.',
    description: 'Returns the list of actions on a specified partitioned treaty.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      treatyNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      treatySuffix: z.string(),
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
  .output(TreatyActionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTreatyCongressTreatyNumberCommittees = os
  .route({
    method: 'GET',
    path: '/treaty/{congress}/{treatyNumber}/committees',
    tags: ['treaty'],
    summary: 'Returns the list of committees associated with a specified treaty.',
    description: 'Returns the list of committees associated with a specified treaty.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      treatyNumber: z.preprocess(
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
  .output(TreatyCommitteesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
