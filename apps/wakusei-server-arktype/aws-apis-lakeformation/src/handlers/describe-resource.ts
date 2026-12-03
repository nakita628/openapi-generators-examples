import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeResourceResponseSchema } from '../components'

export const postDescribeResource = os
  .route({
    method: 'POST',
    path: '/DescribeResource',
    description:
      'Retrieves the current data access role for the given resource registered in Lake Formation.',
    successDescription: 'Success',
  })
  .input(type({ ResourceArn: type('string').describe('The resource ARN.') }))
  .output(DescribeResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
