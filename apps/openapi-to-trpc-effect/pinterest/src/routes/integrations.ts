import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(IntegrationRecordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsCommerce: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationMetadataCreateSchema))
    .output(Schema.toStandardSchemaV1(IntegrationMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsCommerceExternalBusinessId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_business_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IntegrationMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsCommerceExternalBusinessId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_business_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IntegrationMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsCommerceExternalBusinessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_business_id: Schema.String,
          additional_id_1: Schema.optionalKey(Schema.String),
          connected_advertiser_id: Schema.optionalKey(Schema.String),
          connected_lba_id: Schema.optionalKey(Schema.String),
          connected_merchant_id: Schema.optionalKey(Schema.String),
          connected_tag_id: Schema.optionalKey(Schema.String),
          partner_access_token: Schema.optionalKey(Schema.String),
          partner_access_token_expiry: Schema.optionalKey(Schema.Number),
          partner_metadata: Schema.optionalKey(Schema.String),
          partner_primary_email: Schema.optionalKey(Schema.String),
          partner_refresh_token: Schema.optionalKey(Schema.String),
          partner_refresh_token_expiry: Schema.optionalKey(Schema.Number),
          scopes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsLogs: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationLogsRequestCreateSchema))
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: PinterestLibIntegerFormatTypeSchema })))
    .output(Schema.toStandardSchemaV1(IntegrationRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
