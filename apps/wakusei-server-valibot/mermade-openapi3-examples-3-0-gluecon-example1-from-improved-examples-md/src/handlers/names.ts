import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNames = os
  .route({ method: 'GET', path: '/names' })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
