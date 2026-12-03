import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatus = os
  .route({ method: 'GET', path: '/status', tags: ['status'] })
  .input(z.object({ msg_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
