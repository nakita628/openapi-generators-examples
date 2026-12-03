import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DatafeedsCustomBatchRequestEntrySchema,
  DatafeedsCustomBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datafeedsRouter = t.router({
  postDatafeedsBatch: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dryRun: v.boolean(),
          entries: v.pipe(
            v.array(DatafeedsCustomBatchRequestEntrySchema),
            v.description('The request entries to be processed in the batch.'),
          ),
        }),
      ),
    )
    .output(DatafeedsCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
