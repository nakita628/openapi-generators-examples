import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOpsMetadataResultSchema, OpsMetadataFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMListOpsMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            OpsMetadataFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more filters to limit the number of OpsMetadata objects returned by the call.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
