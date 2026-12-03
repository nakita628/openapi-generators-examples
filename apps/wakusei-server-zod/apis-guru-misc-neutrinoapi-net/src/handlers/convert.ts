import { os } from '@orpc/server'
import * as z from 'zod'
import { ConvertResponseSchema } from '../components'

export const getConvert = os
  .route({
    method: 'GET',
    path: '/convert',
    tags: ['E-commerce'],
    summary: 'Convert',
    description: 'A currency and unit conversion tool',
  })
  .input(z.object({ 'from-value': z.string(), 'from-type': z.string(), 'to-type': z.string() }))
  .output(ConvertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
