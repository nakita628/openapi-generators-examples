import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DateSchema, ListPublicKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeys: t.procedure
      .input(
        z.object({
          NextToken: z.string().exactOptional(),
          StartTime: z
            .intersection(
              DateSchema,
              z
                .any()
                .meta({
                  description:
                    'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
                }),
            )
            .exactOptional(),
          EndTime: z
            .intersection(
              DateSchema,
              z
                .any()
                .meta({
                  description:
                    'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(ListPublicKeysResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
