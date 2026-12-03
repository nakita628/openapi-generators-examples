import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          label: v.pipe(v.string(), v.description('The integration label')),
          provider: IntegrationProviderSchema,
        }),
      ),
    )
    .output(IntegrationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrations: t.procedure
    .input(
      v.partial(
        v.strictObject({
          label: v.pipe(v.string(), v.description('Label of the integration')),
          configs: v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
          provider: IntegrationProviderSchema,
          features: v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        }),
      ),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Integration ID')) }))
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        label: v.optional(v.pipe(v.string(), v.description('Label of the integration'))),
        configs: v.optional(
          v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
        ),
        provider: v.optional(IntegrationProviderSchema),
        features: v.optional(
          v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        ),
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Integration ID')) }))
    .output(DeletedIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdAttachSourceId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
      }),
    )
    .output(AttachedIntegrationToSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdDetachSourceId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
      }),
    )
    .output(DetachedIntegrationFromSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
