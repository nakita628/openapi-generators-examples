import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['global'],
    summary: 'List global resources',
    successDescription: 'Return Status OK and/or resource list',
  })
  .input(
    v.object({
      hypermedia: v.optional(v.optional(v.picklist(['yes', 'no']), 'yes')),
      'content-type': v.optional(
        v.optional(
          v.picklist(['application/json', 'text/html', 'text/xml', 'application/xml']),
          'application/json',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ status: v.literal('OK') })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
