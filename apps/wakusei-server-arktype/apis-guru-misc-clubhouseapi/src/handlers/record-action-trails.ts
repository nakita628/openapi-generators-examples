import { os } from '@orpc/server'
import { type } from 'arktype'

export const postRecordActionTrails = os
  .route({
    method: 'POST',
    path: '/record_action_trails',
    summary: 'analytics',
    successDescription: 'always empty',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
