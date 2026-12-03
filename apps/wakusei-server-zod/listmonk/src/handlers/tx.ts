import { os } from '@orpc/server'
import * as z from 'zod'
import { TransactionalMessageSchema } from '../components'

export const postTx = os
  .route({
    method: 'POST',
    path: '/tx',
    tags: ['Transactional'],
    description: 'send message to a subscriber',
  })
  .input(TransactionalMessageSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
