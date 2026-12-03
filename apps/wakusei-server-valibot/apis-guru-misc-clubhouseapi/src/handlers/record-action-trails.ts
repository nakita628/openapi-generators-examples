import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRecordActionTrails = os
  .route({
    method: 'POST',
    path: '/record_action_trails',
    summary: 'analytics',
    successDescription: 'always empty',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
