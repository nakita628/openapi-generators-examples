import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[created_at][gte]': z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
        .exactOptional(),
      'filter[created_at][gt]': z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
        .exactOptional(),
      'filter[created_at][lte]': z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
        .exactOptional(),
      'filter[created_at][lt]': z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
        .exactOptional(),
      'filter[direction][eq]': z
        .string()
        .meta({ examples: ['inbound'] })
        .exactOptional(),
      'filter[from][eq]': z
        .string()
        .meta({ examples: ['+13127367276'] })
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [2] })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [2] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(FaxSchema).exactOptional(),
      meta: z
        .object({})
        .meta({ examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }] })
        .exactOptional(),
    }),
  )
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
  .output(z.object({ data: FaxSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxesId = os
  .route({
    method: 'GET',
    path: '/faxes/{id}',
    tags: ['Programmable Fax Commands'],
    summary: 'View a fax',
    successDescription: 'Get fax response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: FaxSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(
    z
      .object({
        result: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      })
      .meta({ examples: [{ data: { result: 'ok' } }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
