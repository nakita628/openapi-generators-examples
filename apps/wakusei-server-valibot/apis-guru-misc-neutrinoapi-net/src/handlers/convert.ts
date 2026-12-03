import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConvertResponseSchema } from '../components'

export const getConvert = os
  .route({
    method: 'GET',
    path: '/convert',
    tags: ['E-commerce'],
    summary: 'Convert',
    description: 'A currency and unit conversion tool',
  })
  .input(v.object({ 'from-value': v.string(), 'from-type': v.string(), 'to-type': v.string() }))
  .output(ConvertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
