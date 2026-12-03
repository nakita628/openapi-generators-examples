import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      'filter[phone_number_type]': v.optional(
        v.pipe(v.picklist(['local', 'national', 'toll-free']), v.metadata({ examples: ['local'] })),
      ),
      'filter[action]': v.optional(
        v.pipe(v.picklist(['ordering', 'porting']), v.metadata({ examples: ['porting'] })),
      ),
      'sort[]': v.optional(
        v.pipe(
          v.picklist(['action', 'country_code', 'locality', 'phone_number_type']),
          v.metadata({ examples: ['country_code'] }),
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocReqsRequirementListSchema, meta: PaginationMetaSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocReqsRequirementSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
