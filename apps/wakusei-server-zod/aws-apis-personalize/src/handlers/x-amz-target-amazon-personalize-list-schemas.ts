import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSchemasResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListSchemas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListSchemas',
    description:
      'Returns the list of schemas associated with the account. The response provides the properties for each schema, including the Amazon Resource Name (ARN). For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
