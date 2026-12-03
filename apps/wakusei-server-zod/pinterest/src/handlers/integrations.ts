import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataSchema,
  IntegrationRecordSchema,
  MessageResponseSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const getIntegrations = os
  .route({
    method: 'GET',
    path: '/integrations',
    tags: ['integrations'],
    summary: 'Get integration metadata list',
    description:
      "Get integration metadata list.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(IntegrationRecordSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrationsCommerce = os
  .route({
    method: 'POST',
    path: '/integrations/commerce',
    tags: ['integrations'],
    summary: 'Create commerce integration',
    description:
      "Create commerce integration metadata to link an external business ID with a Pinterest merchant & ad account. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(IntegrationMetadataCreateSchema)
  .output(IntegrationMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsCommerceExternalBusinessId = os
  .route({
    method: 'GET',
    path: '/integrations/commerce/{external_business_id}',
    tags: ['integrations'],
    summary: 'Get commerce integration',
    description:
      "Get commerce integration metadata associated with the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ external_business_id: z.string() }))
  .output(IntegrationMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsCommerceExternalBusinessId = os
  .route({
    method: 'DELETE',
    path: '/integrations/commerce/{external_business_id}',
    tags: ['integrations'],
    summary: 'Delete commerce integration',
    description:
      "Delete commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ external_business_id: z.string() }))
  .output(IntegrationMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIntegrationsCommerceExternalBusinessId = os
  .route({
    method: 'PATCH',
    path: '/integrations/commerce/{external_business_id}',
    tags: ['integrations'],
    summary: 'Update commerce integration',
    description:
      "Update commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrationsLogs = os
  .route({
    method: 'POST',
    path: '/integrations/logs',
    tags: ['integrations'],
    summary: 'Receives batched logs from integration applications.',
    description:
      "This endpoint receives batched logs from integration applications on partner platforms.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(IntegrationLogsRequestCreateSchema)
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsId = os
  .route({
    method: 'GET',
    path: '/integrations/{id}',
    tags: ['integrations'],
    summary: 'Get integration metadata',
    description:
      "Get integration metadata by ID.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ id: PinterestLibIntegerFormatTypeSchema }))
  .output(IntegrationRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
