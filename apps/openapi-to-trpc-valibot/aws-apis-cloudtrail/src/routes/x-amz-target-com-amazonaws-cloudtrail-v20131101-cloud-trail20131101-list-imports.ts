import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.partial(
          v.object({
            MaxResults: v.string(),
            NextToken: v.string(),
            Destination: v.intersect([
              EventDataStoreArnSchema,
              v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
            ]),
            ImportStatus: v.intersect([
              ImportStatusSchema,
              v.pipe(v.any(), v.description(' The status of the import. ')),
            ]),
          }),
        ),
      )
      .output(ListImportsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
