import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DocReqsRequirementTypeListSchema,
  DocReqsRequirementTypeSchema,
  PaginationMetaSchema,
} from '../components'

export const getRequirementTypes = os
  .route({
    method: 'GET',
    path: '/requirement_types',
    tags: ['Requirement Types'],
    summary: 'List all requirement types',
    description: 'List all requirement types ordered by created_at descending',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      'filter[name][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['utility bill'] })),
      ),
      'sort[]': v.optional(
        v.pipe(
          v.picklist(['created_at', 'name', 'updated_at']),
          v.metadata({ examples: ['country_code'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: DocReqsRequirementTypeListSchema, meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequirementTypesId = os
  .route({
    method: 'GET',
    path: '/requirement_types/{id}',
    tags: ['Requirement Types'],
    summary: 'Retrieve a requirement types',
    description: 'Retrieve a requirement type by id',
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
  .output(v.partial(v.object({ data: DocReqsRequirementTypeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
