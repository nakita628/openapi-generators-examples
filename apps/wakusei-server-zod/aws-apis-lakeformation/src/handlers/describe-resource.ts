import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeResourceResponseSchema } from '../components'

export const postDescribeResource = os
  .route({
    method: 'POST',
    path: '/DescribeResource',
    description:
      'Retrieves the current data access role for the given resource registered in Lake Formation.',
    successDescription: 'Success',
  })
  .input(z.object({ ResourceArn: z.string().meta({ description: 'The resource ARN.' }) }))
  .output(DescribeResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
