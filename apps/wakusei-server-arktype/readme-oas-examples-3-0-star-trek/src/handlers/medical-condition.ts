import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullResponseSchema,
} from '../components'

export const getMedicalCondition = os
  .route({
    method: 'GET',
    path: '/medicalCondition',
    tags: ['MedicalCondition'],
    description: 'Retrival of a single medical condition',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(MedicalConditionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMedicalConditionSearch = os
  .route({
    method: 'GET',
    path: '/medicalCondition/search',
    tags: ['MedicalCondition'],
    description: 'Pagination over medical conditions',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': type('string'),
    }),
  )
  .output(MedicalConditionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedicalConditionSearch = os
  .route({
    method: 'POST',
    path: '/medicalCondition/search',
    tags: ['MedicalCondition'],
    description: 'Searching medical conditions',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'apiKey?': type('string'),
    }),
  )
  .output(MedicalConditionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
