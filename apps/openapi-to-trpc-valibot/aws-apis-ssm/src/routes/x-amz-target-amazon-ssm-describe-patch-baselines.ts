import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribePatchBaselinesResultSchema,
  PatchOrchestratorFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribePatchBaselinesRouter = t.router({
  postXAmzTargetAmazonSSMDescribePatchBaselines: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            PatchOrchestratorFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Each element in the array is a structure containing a key-value pair.</p> <p>Supported keys for <code>DescribePatchBaselines</code> include the following:</p> <ul> <li> <p> <b> <code>NAME_PREFIX</code> </b> </p> <p>Sample values: <code>AWS-</code> | <code>My-</code> </p> </li> <li> <p> <b> <code>OWNER</code> </b> </p> <p>Sample values: <code>AWS</code> | <code>Self</code> </p> </li> <li> <p> <b> <code>OPERATING_SYSTEM</code> </b> </p> <p>Sample values: <code>AMAZON_LINUX</code> | <code>SUSE</code> | <code>WINDOWS</code> </p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribePatchBaselinesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
