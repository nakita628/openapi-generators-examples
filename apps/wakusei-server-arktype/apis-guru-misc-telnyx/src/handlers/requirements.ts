import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[country_code]?': type('string'),
      'filter[phone_number_type]?': type("'local' | 'national' | 'toll-free'"),
      'filter[action]?': type("'ordering' | 'porting'"),
      'sort[]?': type("'action' | 'country_code' | 'locality' | 'phone_number_type'"),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': DocReqsRequirementListSchema, 'meta?': PaginationMetaSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': DocReqsRequirementSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
