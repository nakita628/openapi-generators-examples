import { os } from '@orpc/server'
import { type } from 'arktype'
import { BusinessNameSchema } from '../components'

export const getBusinessNames = os
  .route({
    method: 'GET',
    path: '/business-names',
    tags: ['Business Names'],
    summary: 'Retrieve a list of business names',
    description: 'Retrieve a list of business names\n',
    successDescription: 'A list of business names was retrieved successfully',
  })
  .output(type(BusinessNameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
