import { os } from '@orpc/server'
import { EndpointGetIndustriesSchema } from '../components'

export const getIndustries = os
  .route({
    method: 'GET',
    path: '/industries',
    tags: ['industries'],
    successDescription: 'Valid Response',
  })
  .output(EndpointGetIndustriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
