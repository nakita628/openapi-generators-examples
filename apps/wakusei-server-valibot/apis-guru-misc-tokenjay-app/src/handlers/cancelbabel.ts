import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCancelbabelBoxId = os
  .route({ method: 'GET', path: '/cancelbabel/{boxId}', tags: ['babel-fee-controller'] })
  .input(v.object({ boxId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
