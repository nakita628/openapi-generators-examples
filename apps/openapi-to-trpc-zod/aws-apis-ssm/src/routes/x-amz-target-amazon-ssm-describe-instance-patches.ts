import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeInstancePatchesResultSchema,
  InstanceIdSchema,
  PatchOrchestratorFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstancePatchesRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstancePatches: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
