import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataSchema,
  IntegrationRecordSchema,
  MessageResponseSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(IntegrationRecordSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsCommerce: t.procedure
    .input(IntegrationMetadataCreateSchema)
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsCommerceExternalBusinessId: t.procedure
    .input(v.object({ external_business_id: v.string() }))
    .output(IntegrationMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsCommerceExternalBusinessId: t.procedure
    .input(v.object({ external_business_id: v.string() }))
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsCommerceExternalBusinessId: t.procedure
    .input(
      v.object({
        external_business_id: v.string(),
        additional_id_1: v.optional(v.string()),
        connected_advertiser_id: v.optional(v.string()),
        connected_lba_id: v.optional(v.string()),
        connected_merchant_id: v.optional(v.string()),
        connected_tag_id: v.optional(v.string()),
        partner_access_token: v.optional(v.string()),
        partner_access_token_expiry: v.optional(v.number()),
        partner_metadata: v.optional(v.string()),
        partner_primary_email: v.optional(v.string()),
        partner_refresh_token: v.optional(v.string()),
        partner_refresh_token_expiry: v.optional(v.number()),
        scopes: v.optional(v.string()),
      }),
    )
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsLogs: t.procedure
    .input(IntegrationLogsRequestCreateSchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(v.object({ id: PinterestLibIntegerFormatTypeSchema }))
    .output(IntegrationRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
