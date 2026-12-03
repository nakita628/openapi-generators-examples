import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOpsMetadataResultSchema, OpsMetadataFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMListOpsMetadata: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            OpsMetadataFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters to limit the number of OpsMetadata objects returned by the call.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
