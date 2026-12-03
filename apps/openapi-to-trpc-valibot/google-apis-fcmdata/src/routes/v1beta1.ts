import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema } from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ParentDeliveryData: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
