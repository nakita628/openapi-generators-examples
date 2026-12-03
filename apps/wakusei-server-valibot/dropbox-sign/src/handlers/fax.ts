import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ fax_id: v.string() }))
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
  .input(v.object({ fax_id: v.string() }))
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
  .input(v.object({ fax_id: v.string() }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
