import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetLabelsResultSchema, IdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetLabels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels',
    description:
      'Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 10 and 50. To get the next page results, provide the pagination token from the <code>GetGetLabelsResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      name: v.optional(
        v.intersect([
          IdentifierSchema,
          v.pipe(v.any(), v.description('The name of the label or labels to get.')),
        ]),
      ),
    }),
  )
  .output(GetLabelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
