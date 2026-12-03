import { os } from '@orpc/server'
import * as v from 'valibot'
import { TransactionalMessageSchema } from '../components'

export const postTx = os
  .route({
    method: 'POST',
    path: '/tx',
    tags: ['Transactional'],
    description: 'send message to a subscriber',
  })
  .input(TransactionalMessageSchema)
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
