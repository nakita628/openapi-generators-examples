import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels',
    tags: ['App'],
    summary: 'Get Labels',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(type({ 'camera?': type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
