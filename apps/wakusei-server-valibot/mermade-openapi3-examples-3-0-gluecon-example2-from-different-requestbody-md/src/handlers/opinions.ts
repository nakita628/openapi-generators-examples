import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOpinions = os
  .route({ method: 'POST', path: '/opinions' })
  .input(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
