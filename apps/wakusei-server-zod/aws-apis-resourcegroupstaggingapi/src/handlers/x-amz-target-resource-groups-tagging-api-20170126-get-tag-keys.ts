import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTagKeysOutputSchema } from '../components'

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
    description:
      '<p>Returns all tag keys currently in use in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ PaginationToken: z.string().exactOptional() }))
  .output(GetTagKeysOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
