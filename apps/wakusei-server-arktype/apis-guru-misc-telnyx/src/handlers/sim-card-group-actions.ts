import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, SIMCardGroupActionSchema } from '../components'

export const getSimCardGroupActions = os
  .route({
    method: 'GET',
    path: '/sim_card_group_actions',
    tags: ['SIM Card Group Actions'],
    summary: 'List SIM card group actions',
    description:
      'This API allows listing a paginated collection a SIM card group actions. It allows to explore a collection of existing asynchronous operation using specific filters.',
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
      'filter[sim_card_group_id]?': type('string.uuid'),
      'filter[status]?': type("'in-progress' | 'completed' | 'failed'"),
      'filter[type]?': type("'set_private_wireless_gateway' | 'remove_private_wireless_gateway'"),
    }),
  )
  .output(type({ 'data?': type(SIMCardGroupActionSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardGroupActionsId = os
  .route({
    method: 'GET',
    path: '/sim_card_group_actions/{id}',
    tags: ['SIM Card Group Actions'],
    summary: 'Get SIM card group action details',
    description:
      'This API allows fetching detailed information about a SIM card group action resource to make follow-ups in an existing asynchronous operation.',
    successDescription: 'Successful Response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': SIMCardGroupActionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
