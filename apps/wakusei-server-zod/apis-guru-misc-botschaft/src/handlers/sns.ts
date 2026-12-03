import { os } from '@orpc/server'
import * as z from 'zod'
import { SnsMessageRequestSchema } from '../components'

export const getSns = os
  .route({
    method: 'GET',
    path: '/sns',
    tags: ['sns'],
    summary: 'Sns Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSns = os
  .route({
    method: 'POST',
    path: '/sns',
    tags: ['sns'],
    summary: 'Sns Post',
    successDescription: 'Successful Response',
  })
  .input(SnsMessageRequestSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
