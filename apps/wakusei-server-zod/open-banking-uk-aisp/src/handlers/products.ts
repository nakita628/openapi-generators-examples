import { os } from '@orpc/server'
import { OBReadProduct2Schema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Products'],
    summary: 'Get Products',
    description:
      'Enables an AISP to retrieve the account product information for account(s) that the PSU has consented to.',
    successDescription: 'Products Read',
  })
  .output(OBReadProduct2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
