import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTagValuesOutputSchema, TagKeySchema } from '../components'

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValues = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
    description:
      '<p>Returns all tag values for the specified key that are used in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PaginationToken: z.string().exactOptional(),
      Key: z.intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
          }),
      ),
    }),
  )
  .output(GetTagValuesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
