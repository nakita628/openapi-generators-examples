import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetAmpUrlsResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AmpUrlsBatchGet: t.procedure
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
          lookupStrategy: v.pipe(
            v.picklist(['FETCH_LIVE_DOC', 'IN_INDEX_DOC']),
            v.description('The lookup_strategy being requested.'),
          ),
          urls: v.pipe(
            v.array(v.string()),
            v.description(
              'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
            ),
          ),
        }),
      ),
    )
    .output(BatchGetAmpUrlsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
