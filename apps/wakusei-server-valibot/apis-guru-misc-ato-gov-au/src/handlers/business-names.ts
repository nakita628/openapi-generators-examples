import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(BusinessNameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
