import { os } from '@orpc/server'
import * as v from 'valibot'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

export const getRiftboundContentV1Contents = os
  .route({
    method: 'GET',
    path: '/riftbound/content/v1/contents',
    tags: ['riftbound-content-v1'],
    summary: 'Get riftbound content',
    description: 'Get riftbound content',
    successDescription: 'Success',
  })
  .input(v.object({ locale: v.optional(v.string()) }))
  .output(RiftboundContentV1RiftboundContentDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
