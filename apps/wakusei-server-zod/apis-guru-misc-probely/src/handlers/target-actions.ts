import { os } from '@orpc/server'
import { ActionsSchema, TargetIdsSchema } from '../components'

export const postTargetActions = os
  .route({
    method: 'POST',
    path: '/target-actions/',
    tags: ['Account'],
    summary: 'Available actions for the selected targets',
    successDescription: 'Available actions for targets',
  })
  .input(TargetIdsSchema)
  .output(ActionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
