import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AmendmentActions2Schema,
  AmendmentAmendmentsSchema,
  AmendmentCosponsorsSchema,
  AmendmentNumberSchema,
  AmendmentSchema,
  AmendmentTextSchema,
} from '../components'

export const getAmendment = os
  .route({
    method: 'GET',
    path: '/amendment',
    tags: ['amendments'],
    summary: 'Returns a list of amendments sorted by date of latest action.',
    description: 'Returns a list of amendments sorted by date of latest action.',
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
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongress = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}',
    tags: ['amendments'],
    summary:
      'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
    description:
      'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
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
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentType = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}',
    tags: ['amendments'],
    summary:
      'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
    description:
      'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      amendmentType: z.string(),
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
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumber = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}',
    tags: ['amendments'],
    summary: 'Returns detailed information for a specified amendment.',
    description: 'Returns detailed information for a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      amendmentType: z.string(),
      amendmentNumber: z.string(),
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
  .output(AmendmentNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberActions = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/actions',
    tags: ['amendments'],
    summary: 'Returns the list of actions on a specified amendment.',
    description: 'Returns the list of actions on a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      amendmentType: z.string(),
      amendmentNumber: z.string(),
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
  .output(AmendmentActions2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/cosponsors',
    tags: ['amendments'],
    summary: 'Returns the list of cosponsors on a specified amendment.',
    description: 'Returns the list of cosponsors on a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      amendmentType: z.string(),
      amendmentNumber: z.string(),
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
  .output(AmendmentCosponsorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberAmendments = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/amendments',
    tags: ['amendments'],
    summary: 'Returns the list of amendments to a specified amendment.',
    description: 'Returns the list of amendments to a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      amendmentType: z.string(),
      amendmentNumber: z.string(),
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
  .output(AmendmentAmendmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberText = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/text',
    tags: ['amendments'],
    summary:
      'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
    description:
      'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      amendmentType: z.string(),
      amendmentNumber: z.string(),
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
  .output(AmendmentTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
