import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventDataStoreArnSchema,
  ImportStatusSchema,
  ListImportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImports: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          Destination: z
            .intersection(
              EventDataStoreArnSchema,
              z.any().meta({ description: ' The ARN of the destination event data store. ' }),
            )
            .exactOptional(),
          ImportStatus: z
            .intersection(
              ImportStatusSchema,
              z.any().meta({ description: ' The status of the import. ' }),
            )
            .exactOptional(),
        }),
      )
      .output(ListImportsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
