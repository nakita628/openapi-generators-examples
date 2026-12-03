import { os } from '@orpc/server'
import * as z from 'zod'

export const getNames = os
  .route({ method: 'GET', path: '/names' })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
