import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DateSchema, ListPublicKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeys: t.procedure
      .input(
        v.partial(
          v.object({
            NextToken: v.string(),
            StartTime: v.intersect([
              DateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
                ),
              ),
            ]),
            EndTime: v.intersect([
              DateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(ListPublicKeysResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
