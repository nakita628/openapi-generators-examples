import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInternalNetmonCorrelation = os
  .route({
    method: 'GET',
    path: '/internal/Netmon/correlation',
    tags: ['Netmon'],
    successDescription: 'Success',
  })
  .input(type({ 'macAddress?': type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
