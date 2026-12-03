import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ResourceCatalogsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceProductsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceVersionsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
