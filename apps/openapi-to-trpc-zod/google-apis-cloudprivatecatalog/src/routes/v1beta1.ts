import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ResourceCatalogsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceProductsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceVersionsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
