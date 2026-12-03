import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(IntegrationRecordSchema),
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
    .input(z.object({ external_business_id: z.string() }))
    .output(IntegrationMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsCommerceExternalBusinessId: t.procedure
    .input(z.object({ external_business_id: z.string() }))
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsCommerceExternalBusinessId: t.procedure
    .input(
      z.object({
        external_business_id: z.string(),
        additional_id_1: z.string().exactOptional(),
        connected_advertiser_id: z.string().exactOptional(),
        connected_lba_id: z.string().exactOptional(),
        connected_merchant_id: z.string().exactOptional(),
        connected_tag_id: z.string().exactOptional(),
        partner_access_token: z.string().exactOptional(),
        partner_access_token_expiry: z.number().exactOptional(),
        partner_metadata: z.string().exactOptional(),
        partner_primary_email: z.string().exactOptional(),
        partner_refresh_token: z.string().exactOptional(),
        partner_refresh_token_expiry: z.number().exactOptional(),
        scopes: z.string().exactOptional(),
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
    .input(z.object({ id: PinterestLibIntegerFormatTypeSchema }))
    .output(IntegrationRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
