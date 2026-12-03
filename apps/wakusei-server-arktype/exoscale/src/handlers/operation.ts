import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationSchema } from '../components'

export const getOperationId = os
  .route({
    method: 'GET',
    path: '/operation/{id}',
    tags: ['operation'],
    summary: 'Retrieve Operation details',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
