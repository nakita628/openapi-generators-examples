import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListImportFailuresResponseSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          ImportId: z.intersection(
            UUIDSchema,
            z.any().meta({ description: ' The ID of the import. ' }),
          ),
        }),
      )
      .output(ListImportFailuresResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
