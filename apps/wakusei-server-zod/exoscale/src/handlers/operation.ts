import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationSchema } from '../components'

export const getOperationId = os
  .route({
    method: 'GET',
    path: '/operation/{id}',
    tags: ['operation'],
    summary: 'Retrieve Operation details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
