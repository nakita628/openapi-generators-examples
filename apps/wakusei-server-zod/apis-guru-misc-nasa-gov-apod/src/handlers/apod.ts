import { os } from '@orpc/server'
import * as z from 'zod'

export const getApod = os
  .route({
    method: 'GET',
    path: '/apod',
    tags: ['request tag'],
    summary: 'Returns images',
    description: 'Returns the picture of the day',
    successDescription: 'successful operation',
  })
  .input(z.object({ date: z.string().exactOptional(), hd: z.stringbool().exactOptional() }))
  .output(z.array(z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
