import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeAffectedEntitiesResponseSchema,
  EntityFilterSchema,
  LocaleSchema,
} from '../components'

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
    description:
      '<p>Returns a list of entities that have been affected by the specified events, based on the specified filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. Events that have impact beyond that of the affected entities, or where the extent of impact is unknown, include at least one entity indicating this.</p> <p>At least one event ARN is required.</p> <note> <ul> <li> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </li> <li> <p>This operation supports resource-level permissions. You can use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filter: z.intersection(
        EntityFilterSchema,
        z
          .any()
          .meta({
            description:
              'Values to narrow the results returned. At least one event ARN is required.',
          }),
      ),
      locale: z
        .intersection(
          LocaleSchema,
          z
            .any()
            .meta({
              description:
                'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeAffectedEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
