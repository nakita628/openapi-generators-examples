import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServicesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServices',
    description: 'List services with summaries of detail data.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListServicesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
