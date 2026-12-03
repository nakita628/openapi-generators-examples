import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocReqsRequirementListSchema,
  DocReqsRequirementSchema,
  PaginationMetaSchema,
} from '../components'

export const getRequirements = os
  .route({
    method: 'GET',
    path: '/requirements',
    tags: ['Requirements'],
    summary: 'List all requirements',
    description: 'List all requirements with filtering, sorting, and pagination',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[phone_number_type]': z
        .enum(['local', 'national', 'toll-free'])
        .meta({ examples: ['local'] })
        .exactOptional(),
      'filter[action]': z
        .enum(['ordering', 'porting'])
        .meta({ examples: ['porting'] })
        .exactOptional(),
      'sort[]': z
        .enum(['action', 'country_code', 'locality', 'phone_number_type'])
        .meta({ examples: ['country_code'] })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: DocReqsRequirementListSchema.exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequirementsId = os
  .route({
    method: 'GET',
    path: '/requirements/{id}',
    tags: ['Requirements'],
    summary: 'Retrieve a document requirement',
    description: 'Retrieve a document requirement record',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: DocReqsRequirementSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
