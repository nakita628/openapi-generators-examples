import { os } from '@orpc/server'
import { type } from 'arktype'
import { VLMMonitorRequestSchema } from '../components'

export const getVlmMonitor = os
  .route({
    method: 'GET',
    path: '/vlm/monitor',
    tags: ['Chat'],
    summary: 'Get current VLM watch job',
    description:
      '**Access:** Admin role required.\n\nReturns the current (or most recently completed) VLM watch job.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVlmMonitor = os
  .route({
    method: 'POST',
    path: '/vlm/monitor',
    tags: ['Chat'],
    summary: 'Start a VLM watch job',
    description:
      '**Access:** Admin role required.\n\nStart monitoring a camera with the vision provider. The VLM analyzes live frames until the specified condition is met, then sends a notification. Only one watch job can run at a time.',
    successDescription: 'Successful Response',
  })
  .input(VLMMonitorRequestSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVlmMonitor = os
  .route({
    method: 'DELETE',
    path: '/vlm/monitor',
    tags: ['Chat'],
    summary: 'Cancel the current VLM watch job',
    description: '**Access:** Admin role required.\n\nCancels the running watch job if one exists.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
