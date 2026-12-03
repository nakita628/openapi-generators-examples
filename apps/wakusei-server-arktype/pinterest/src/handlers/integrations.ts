import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(IntegrationRecordSchema).array() }))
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
  .input(type({ external_business_id: type('string') }))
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
  .input(type({ external_business_id: type('string') }))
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
    type({
      external_business_id: type('string'),
      'additional_id_1?': type('string'),
      'connected_advertiser_id?': type('string'),
      'connected_lba_id?': type('string'),
      'connected_merchant_id?': type('string'),
      'connected_tag_id?': type('string'),
      'partner_access_token?': type('string'),
      'partner_access_token_expiry?': type('number'),
      'partner_metadata?': type('string'),
      'partner_primary_email?': type('string'),
      'partner_refresh_token?': type('string'),
      'partner_refresh_token_expiry?': type('number'),
      'scopes?': type('string'),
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
  .input(type({ id: PinterestLibIntegerFormatTypeSchema }))
  .output(IntegrationRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
