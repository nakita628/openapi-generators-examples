import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RegionalinventoryCustomBatchRequestEntrySchema,
  RegionalinventoryCustomBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const regionalinventoryRouter = t.router({
  postRegionalinventoryBatch: t.procedure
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
          entries: v.pipe(
            v.array(RegionalinventoryCustomBatchRequestEntrySchema),
            v.description('The request entries to be processed in the batch.'),
          ),
        }),
      ),
    )
    .output(RegionalinventoryCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
