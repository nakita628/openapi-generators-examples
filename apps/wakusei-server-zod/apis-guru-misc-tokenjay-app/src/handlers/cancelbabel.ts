import { os } from '@orpc/server'
import * as z from 'zod'

export const getCancelbabelBoxId = os
  .route({ method: 'GET', path: '/cancelbabel/{boxId}', tags: ['babel-fee-controller'] })
  .input(z.object({ boxId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
