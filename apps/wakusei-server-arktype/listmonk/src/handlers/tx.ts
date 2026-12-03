import { os } from '@orpc/server'
import { type } from 'arktype'
import { TransactionalMessageSchema } from '../components'

export const postTx = os
  .route({
    method: 'POST',
    path: '/tx',
    tags: ['Transactional'],
    description: 'send message to a subscriber',
  })
  .input(TransactionalMessageSchema)
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
