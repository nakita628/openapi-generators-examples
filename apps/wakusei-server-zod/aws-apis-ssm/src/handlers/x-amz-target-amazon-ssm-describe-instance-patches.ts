import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeInstancePatchesResultSchema,
  InstanceIdSchema,
  PatchOrchestratorFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeInstancePatches = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
    description:
      'Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceId: z.intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the managed node whose patch state information should be retrieved.',
          }),
      ),
      Filters: z
        .intersection(
          PatchOrchestratorFilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeInstancePatchesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
