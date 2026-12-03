import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOpinions = os
  .route({ method: 'POST', path: '/opinions' })
  .input(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
