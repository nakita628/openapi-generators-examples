import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListImportFailuresResponseSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          ImportId: v.intersect([
            UUIDSchema,
            v.pipe(v.any(), v.description(' The ID of the import. ')),
          ]),
        }),
      )
      .output(ListImportFailuresResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
