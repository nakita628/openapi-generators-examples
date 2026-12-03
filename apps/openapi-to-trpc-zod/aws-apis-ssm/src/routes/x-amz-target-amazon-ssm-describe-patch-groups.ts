import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribePatchGroupsResultSchema, PatchOrchestratorFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribePatchGroupsRouter = t.router({
  postXAmzTargetAmazonSSMDescribePatchGroups: t.procedure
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
                  '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchGroups</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code>.</p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePatchGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
