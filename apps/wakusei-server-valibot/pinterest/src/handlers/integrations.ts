import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(IntegrationRecordSchema),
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
  .input(v.object({ external_business_id: v.string() }))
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
  .input(v.object({ external_business_id: v.string() }))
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
  .input(v.object({ id: PinterestLibIntegerFormatTypeSchema }))
  .output(IntegrationRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
