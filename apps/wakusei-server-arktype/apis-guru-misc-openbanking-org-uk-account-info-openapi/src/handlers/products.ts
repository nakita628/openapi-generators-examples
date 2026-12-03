import { os } from '@orpc/server'
import { OBReadProduct2Schema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Products'],
    summary: 'Get Products',
    successDescription: 'Products Read',
  })
  .output(OBReadProduct2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
