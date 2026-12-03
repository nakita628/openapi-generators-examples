import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateExtensionSecretResponseSchema,
  GetExtensionConfigurationSegmentResponseSchema,
  GetExtensionLiveChannelsResponseSchema,
  GetExtensionSecretsResponseSchema,
  GetExtensionTransactionsResponseSchema,
  GetExtensionsResponseSchema,
  GetReleasedExtensionsResponseSchema,
  SendExtensionPubSubMessageBodySchema,
  SetExtensionConfigurationSegmentBodySchema,
} from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensionsTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExtensionTransactionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.optionalKey(Schema.String),
          extension_id: Schema.String,
          segment: Schema.Literals(['broadcaster', 'developer', 'global']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExtensionConfigurationSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(SetExtensionConfigurationSegmentBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsRequiredConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          extension_id: Schema.String.annotate({
            description: 'The ID of the extension to update.',
          }),
          extension_version: Schema.String.annotate({
            description: 'The version of the extension to update.',
          }),
          required_configuration: Schema.String.annotate({
            description: 'The required\\_configuration string to use with the extension.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsPubsub: t.procedure
    .input(Schema.toStandardSchemaV1(SendExtensionPubSubMessageBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsLive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExtensionLiveChannelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsJwtSecrets: t.procedure
    .output(Schema.toStandardSchemaV1(GetExtensionSecretsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsJwtSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          delay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateExtensionSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          text: Schema.String.annotate({
            description: 'The message. The message may contain a maximum of 280 characters.',
          }),
          extension_id: Schema.String.annotate({
            description: 'The ID of the extension that’s sending the chat message.',
          }),
          extension_version: Schema.String.annotate({
            description: 'The extension’s version number.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          extension_version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsReleased: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          extension_version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetReleasedExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
