import { os } from '@orpc/server'
import { type } from 'arktype'

export const getConstantsResource = os
  .route({
    method: 'GET',
    path: '/constants/{resource}',
    tags: ['constants'],
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    successDescription: 'Success',
  })
  .input(type({ resource: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
