import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionIdSchema, ListUsersResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceListUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListUsers',
    description:
      'Returns metadata of the User such as <code>UserID</code> in the specified collection. Anonymous User (to reserve faces without any identity) is not returned as part of this request. The results are sorted by system generated primary key ID. If the response is truncated, <code>NextToken</code> is returned in the response that can be used in the subsequent request to retrieve the next set of identities.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CollectionId: v.intersect([
        CollectionIdSchema,
        v.pipe(v.any(), v.description('The ID of an existing collection.')),
      ]),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
