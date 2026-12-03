import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration label' }),
          ),
          provider: Schema.optionalKey(IntegrationProviderSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.optionalKey(
              Schema.String.annotate({ description: 'Label of the integration' }),
            ),
            configs: Schema.optionalKey(
              Schema.Union([
                HMACIntegrationConfigsSchema,
                APIKeyIntegrationConfigsSchema,
                HandledAPIKeyIntegrationConfigsSchema,
                HandledHMACConfigsSchema,
                BasicAuthIntegrationConfigsSchema,
                ShopifyIntegrationConfigsSchema,
                VercelLogDrainsIntegrationConfigsSchema,
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              ]).annotate({
                description:
                  'Decrypted Key/Value object of the associated configuration for that provider',
              }),
            ),
            provider: Schema.optionalKey(IntegrationProviderSchema),
            features: Schema.optionalKey(
              Schema.Array(IntegrationFeatureSchema).annotate({
                description: 'List of features to enable (see features list above)',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['label', 'configs', 'provider', 'features'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Integration ID' }),
          label: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label of the integration' }),
          ),
          configs: Schema.optionalKey(
            Schema.Union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ]).annotate({
              description:
                'Decrypted Key/Value object of the associated configuration for that provider',
            }),
          ),
          provider: Schema.optionalKey(IntegrationProviderSchema),
          features: Schema.optionalKey(
            Schema.Array(IntegrationFeatureSchema).annotate({
              description: 'List of features to enable (see features list above)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdAttachSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Integration ID' }),
          source_id: Schema.String.annotate({ description: 'Source ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachedIntegrationToSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdDetachSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Integration ID' }),
          source_id: Schema.String.annotate({ description: 'Source ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DetachedIntegrationFromSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
