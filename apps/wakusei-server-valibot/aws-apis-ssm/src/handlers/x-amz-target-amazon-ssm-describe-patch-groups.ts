import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribePatchGroupsResultSchema, PatchOrchestratorFilterListSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribePatchGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribePatchGroups',
    description: 'Lists all patch groups that have been registered with patch baselines.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          PatchOrchestratorFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribePatchGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
