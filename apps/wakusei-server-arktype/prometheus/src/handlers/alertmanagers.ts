import { os } from '@orpc/server'
import { AlertmanagersOutputBodySchema } from '../components'

export const getAlertmanagers = os
  .route({
    method: 'GET',
    path: '/alertmanagers',
    tags: ['alerts'],
    summary: 'Get Alertmanager discovery',
    successDescription: 'Alertmanager targets retrieved successfully.',
  })
  .output(AlertmanagersOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
