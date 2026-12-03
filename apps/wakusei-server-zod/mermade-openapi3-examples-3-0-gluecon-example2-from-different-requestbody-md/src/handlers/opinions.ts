import { os } from '@orpc/server'
import * as z from 'zod'

export const postOpinions = os
  .route({ method: 'POST', path: '/opinions' })
  .input(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
