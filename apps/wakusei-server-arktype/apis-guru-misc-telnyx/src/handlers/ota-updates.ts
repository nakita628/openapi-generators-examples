import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CompleteOTAUpdateSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../components'

export const getOtaUpdates = os
  .route({
    method: 'GET',
    path: '/ota_updates',
    tags: ['OTA updates'],
    summary: 'List OTA updates',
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
      'filter[status]?': type("'in-progress' | 'completed' | 'failed'"),
      'filter[sim_card_id]?': type('string'),
      'filter[type]?': type("'sim_card_network_preferences'"),
    }),
  )
  .output(type({ 'data?': type(SimplifiedOTAUpdateSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOtaUpdatesId = os
  .route({
    method: 'GET',
    path: '/ota_updates/{id}',
    tags: ['OTA updates'],
    summary: 'Get OTA update',
    description: 'This API returns the details of an Over the Air (OTA) update.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': CompleteOTAUpdateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
