import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AvailableNumbersSchema,
  CountrySchema,
  InboundNumbersSchema,
  ResponseSchema,
} from './components'

export const contract = {
  getAccountNumbers: oc
    .route({
      method: 'GET',
      path: '/account/numbers',
      summary: 'List the numbers you own',
      description: 'Retrieve all the inbound numbers associated with your Vonage account.',
    })
    .input(
      type({
        'application_id?': type('string'),
        'has_application?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'country?': CountrySchema,
        'pattern?': type('string'),
        'search_pattern?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InboundNumbersSchema),
  postNumberBuy: oc
    .route({
      method: 'POST',
      path: '/number/buy',
      summary: 'Buy a number',
      description: 'Request to purchase a specific inbound number.',
    })
    .output(ResponseSchema),
  postNumberCancel: oc
    .route({
      method: 'POST',
      path: '/number/cancel',
      summary: 'Cancel a number',
      description: 'Cancel your subscription for a specific inbound number.',
    })
    .output(ResponseSchema),
  getNumberSearch: oc
    .route({
      method: 'GET',
      path: '/number/search',
      summary: 'Search available numbers',
      description: 'Retrieve inbound numbers that are available for the specified country.',
    })
    .input(
      type({
        country: CountrySchema,
        'type?': type("'landline' | 'mobile-lvn' | 'landline-toll-free'"),
        'pattern?': type('string'),
        'search_pattern?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2'),
        'features?': type(
          "'SMS' | 'VOICE' | 'SMS,VOICE' | 'MMS' | 'SMS,MMS' | 'VOICE,MMS' | 'SMS,MMS,VOICE'",
        ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AvailableNumbersSchema),
  postNumberUpdate: oc
    .route({
      method: 'POST',
      path: '/number/update',
      summary: 'Update a number',
      description: 'Change the behaviour of a number that you own.',
    })
    .output(ResponseSchema),
}
