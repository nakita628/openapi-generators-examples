import { os } from '@orpc/server'
import { ContentsRequestSchema, ContentsResponseSchema } from '../components'

export const postContents = os
  .route({ method: 'POST', path: '/contents', summary: 'Contents' })
  .input(ContentsRequestSchema)
  .output(ContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
