import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  APIKeyIntegrationConfigsSchema,
  AttachedIntegrationToSourceSchema,
  BasicAuthIntegrationConfigsSchema,
  DeletedIntegrationSchema,
  DetachedIntegrationFromSourceSchema,
  HMACIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  IntegrationFeatureSchema,
  IntegrationPaginatedResultSchema,
  IntegrationProviderSchema,
  IntegrationSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure
    .input(
      z.object({
        label: z.string().meta({ description: 'The integration label' }).exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
      }),
    )
    .output(IntegrationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrations: t.procedure
    .input(
      z.strictObject({
        label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
        configs: z
          .union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            z.strictObject({}),
          ])
          .meta({
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          })
          .exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
        features: z
          .array(IntegrationFeatureSchema)
          .meta({ description: 'List of features to enable (see features list above)' })
          .exactOptional(),
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Integration ID' }) }))
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
        configs: z
          .union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            z.strictObject({}),
          ])
          .meta({
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          })
          .exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
        features: z
          .array(IntegrationFeatureSchema)
          .meta({ description: 'List of features to enable (see features list above)' })
          .exactOptional(),
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Integration ID' }) }))
    .output(DeletedIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdAttachSourceId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        source_id: z.string().meta({ description: 'Source ID' }),
      }),
    )
    .output(AttachedIntegrationToSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdDetachSourceId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        source_id: z.string().meta({ description: 'Source ID' }),
      }),
    )
    .output(DetachedIntegrationFromSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
