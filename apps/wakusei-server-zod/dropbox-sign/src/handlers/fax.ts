import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ fax_id: z.string() }))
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
  .input(z.object({ fax_id: z.string() }))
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
  .input(z.object({ fax_id: z.string() }))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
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
