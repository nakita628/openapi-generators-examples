import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatus = os
  .route({ method: 'GET', path: '/status', tags: ['status'] })
  .input(v.object({ msg_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
