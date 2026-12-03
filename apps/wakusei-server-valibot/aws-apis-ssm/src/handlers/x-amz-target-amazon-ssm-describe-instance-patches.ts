import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the managed node whose patch state information should be retrieved.',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          PatchOrchestratorFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribeInstancePatches</code>include the following:</p> <ul> <li> <p> <b> <code>Classification</code> </b> </p> <p>Sample values: <code>Security</code> | <code>SecurityUpdates</code> </p> </li> <li> <p> <b> <code>KBId</code> </b> </p> <p>Sample values: <code>KB4480056</code> | <code>java-1.7.0-openjdk.x86_64</code> </p> </li> <li> <p> <b> <code>Severity</code> </b> </p> <p>Sample values: <code>Important</code> | <code>Medium</code> | <code>Low</code> </p> </li> <li> <p> <b> <code>State</code> </b> </p> <p>Sample values: <code>Installed</code> | <code>InstalledOther</code> | <code>InstalledPendingReboot</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeInstancePatchesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
