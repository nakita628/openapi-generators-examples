import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConvertResponseSchema } from '../components'

export const getConvert = os
  .route({
    method: 'GET',
    path: '/convert',
    tags: ['E-commerce'],
    summary: 'Convert',
    description: 'A currency and unit conversion tool',
  })
  .input(
    type({ 'from-value': type('string'), 'from-type': type('string'), 'to-type': type('string') }),
  )
  .output(ConvertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
