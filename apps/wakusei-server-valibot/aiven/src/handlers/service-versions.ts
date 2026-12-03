import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListServiceVersionsResponseSchema } from '../components'

export const getServiceVersions = os
  .route({
    method: 'GET',
    path: '/service_versions',
    tags: ['Service'],
    summary: 'List service versions',
    successDescription: 'Response',
  })
  .input(
    v.object({
      visible_until: v.optional(
        v.optional(v.picklist(['end-of-availability', 'end-of-life']), 'end-of-availability'),
      ),
    }),
  )
  .output(ListServiceVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
