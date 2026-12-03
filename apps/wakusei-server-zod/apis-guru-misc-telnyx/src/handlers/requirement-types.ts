import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[name][contains]': z
        .string()
        .meta({ examples: ['utility bill'] })
        .exactOptional(),
      'sort[]': z
        .enum(['created_at', 'name', 'updated_at'])
        .meta({ examples: ['country_code'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: DocReqsRequirementTypeListSchema.exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: DocReqsRequirementTypeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
