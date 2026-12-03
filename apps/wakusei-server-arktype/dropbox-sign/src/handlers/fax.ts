import { os } from '@orpc/server'
import { type } from 'arktype'
import { FaxGetResponseSchema, FaxListResponseSchema, FaxSendRequestSchema } from '../components'

export const getFaxFaxId = os
  .route({
    method: 'GET',
    path: '/fax/{fax_id}',
    tags: ['Fax'],
    summary: 'Get Fax',
    description: 'Returns information about a Fax',
    successDescription: 'successful operation',
  })
  .input(type({ fax_id: type('string') }))
  .output(FaxGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFaxFaxId = os
  .route({
    method: 'DELETE',
    path: '/fax/{fax_id}',
    tags: ['Fax'],
    summary: 'Delete Fax',
    description: 'Deletes the specified Fax from the system',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ fax_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxFilesFaxId = os
  .route({
    method: 'GET',
    path: '/fax/files/{fax_id}',
    tags: ['Fax'],
    summary: 'Download Fax Files',
    description: 'Downloads files associated with a Fax',
    successDescription: 'successful operation',
  })
  .input(type({ fax_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxList = os
  .route({
    method: 'GET',
    path: '/fax/list',
    tags: ['Fax'],
    summary: 'Lists Faxes',
    description: 'Returns properties of multiple Faxes',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(FaxListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxSend = os
  .route({
    method: 'POST',
    path: '/fax/send',
    tags: ['Fax'],
    summary: 'Send Fax',
    description: 'Creates and sends a new Fax with the submitted file(s)',
    successDescription: 'successful operation',
  })
  .input(FaxSendRequestSchema)
  .output(FaxGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
