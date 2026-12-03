import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[name][contains]?': type('string'),
      'sort[]?': type("'created_at' | 'name' | 'updated_at'"),
    }),
  )
  .output(type({ 'data?': DocReqsRequirementTypeListSchema, 'meta?': PaginationMetaSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': DocReqsRequirementTypeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
