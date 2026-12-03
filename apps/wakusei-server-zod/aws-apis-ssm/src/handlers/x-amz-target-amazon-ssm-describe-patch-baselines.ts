import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribePatchBaselinesResultSchema,
  PatchOrchestratorFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribePatchBaselines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
    description: 'Lists the patch baselines in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          PatchOrchestratorFilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribePatchBaselinesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
