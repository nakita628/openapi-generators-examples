import { os } from '@orpc/server'
import * as z from 'zod'
import { CallbackListResponseSchema } from '../components'

export const getCallbacks = os
  .route({
    method: 'GET',
    path: '/callbacks',
    tags: ['Callback API'],
    summary: 'Get list of callback types with count for a requested Date.',
    description: 'Get list of callback types with count for a requested Date.',
  })
  .input(
    z.object({
      date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
    }),
  )
  .output(CallbackListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
