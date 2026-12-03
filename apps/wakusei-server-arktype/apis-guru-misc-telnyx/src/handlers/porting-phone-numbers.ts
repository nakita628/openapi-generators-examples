import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActivationStatusSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PortabilityStatusSchema,
} from '../components'

export const getPortingPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/porting_phone_numbers',
    tags: ['Porting Order'],
    summary: 'List all porting phone numbers',
    description: 'Returns a list of your porting phone numbers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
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
      'filter[porting_order_id]?': type('string.uuid'),
      'filter[phone_number]?': type('string'),
      'filter[activation_status]?': ActivationStatusSchema,
      'filter[portability_status]?': PortabilityStatusSchema,
    }),
  )
  .output(type({ 'data?': type(PhoneNumberSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
