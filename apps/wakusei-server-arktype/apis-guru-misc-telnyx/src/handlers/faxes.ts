import { os } from '@orpc/server'
import { type } from 'arktype'
import { FaxSchema, SendFaxRequestSchema } from '../components'

export const getFaxes = os
  .route({
    method: 'GET',
    path: '/faxes',
    tags: ['Programmable Fax Commands'],
    summary: 'View a list of faxes',
    successDescription: 'List faxes response',
  })
  .input(
    type({
      'filter[created_at][gte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[created_at][gt]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[created_at][lte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[created_at][lt]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[direction][eq]?': type('string'),
      'filter[from][eq]?': type('string'),
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page[number]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(FaxSchema).array(), 'meta?': type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxes = os
  .route({
    method: 'POST',
    path: '/faxes',
    tags: ['Programmable Fax Commands'],
    summary: 'Send a fax',
    successStatus: 202,
    successDescription: 'Send fax response',
  })
  .input(SendFaxRequestSchema)
  .output(type({ 'data?': FaxSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxesId = os
  .route({
    method: 'GET',
    path: '/faxes/{id}',
    tags: ['Programmable Fax Commands'],
    summary: 'View a fax',
    successDescription: 'Get fax response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': FaxSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFaxesId = os
  .route({
    method: 'DELETE',
    path: '/faxes/{id}',
    tags: ['Programmable Fax Commands'],
    summary: 'Delete a fax',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxesIdActionsRefresh = os
  .route({
    method: 'POST',
    path: '/faxes/{id}/actions/refresh',
    tags: ['Programmable Fax Commands'],
    summary: 'Refresh a fax',
    description: "Refreshes the inbound fax's media_url when it has expired",
    successDescription: 'Refresh fax response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'result?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
