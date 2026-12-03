import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChannelConnectionSettingsResponseSchema,
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  MarkRecordingAsReadyRequestSchema,
  RecordingSettingsResponseSchema,
  SettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmExtensionsCalling202609InboundCall: t.procedure
    .input(Schema.toStandardSchemaV1(CompletedThirdPartyCallRequestSchema))
    .output(Schema.toStandardSchemaV1(CompletedThirdPartyCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609RecordingsReady: t.procedure
    .input(Schema.toStandardSchemaV1(MarkRecordingAsReadyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          height: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Specifies the height of the calling extension interface.',
            jsonSchemaExamples: [null],
          }),
          isReady: Schema.Boolean.annotate({
            description: 'Indicates if the calling extension is ready for use.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description: 'The name of the calling extension.',
            jsonSchemaExamples: [null],
          }),
          supportsCustomObjects: Schema.Boolean.annotate({
            description: 'Indicates if the calling extension supports custom objects.',
            jsonSchemaExamples: [null],
          }),
          supportsInboundCalling: Schema.Boolean.annotate({
            description: 'Indicates if the calling extension supports inbound calling.',
            jsonSchemaExamples: [null],
          }),
          url: Schema.String.annotate({
            description: 'The URL associated with the calling extension.',
            jsonSchemaExamples: [null],
          }),
          usesCallingWindow: Schema.Boolean.annotate({
            description: 'Indicates if the calling extension uses a separate calling window.',
            jsonSchemaExamples: [null],
          }),
          usesRemote: Schema.Boolean.annotate({
            description: 'Indicates if the calling extension uses remote services.',
            jsonSchemaExamples: [null],
          }),
          width: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Specifies the width of the calling extension interface.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The height setting for the calling extension interface.',
              jsonSchemaExamples: [null],
            }),
          ),
          isReady: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies whether the calling extension is ready for use.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the calling extension.',
              jsonSchemaExamples: [null],
            }),
          ),
          supportsCustomObjects: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the calling extension supports custom objects.',
              jsonSchemaExamples: [null],
            }),
          ),
          supportsInboundCalling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the calling extension supports inbound calling.',
              jsonSchemaExamples: [null],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL associated with the calling extension settings.',
              jsonSchemaExamples: [null],
            }),
          ),
          usesCallingWindow: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the calling extension uses a calling window.',
              jsonSchemaExamples: [null],
            }),
          ),
          usesRemote: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the calling extension uses a remote connection.',
              jsonSchemaExamples: [null],
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The width setting for the calling extension interface.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          isReady: Schema.Boolean.annotate({
            description: 'Indicates whether the channel connection settings are ready.',
            jsonSchemaExamples: [null],
          }),
          url: Schema.String.annotate({
            description: 'The URL associated with the channel connection settings.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          isReady: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the channel connection settings are ready.',
              jsonSchemaExamples: [null],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL for the channel connection settings.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordingSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          urlToRetrieveAuthedRecording: Schema.String.annotate({
            description: 'The URL used to access authenticated call recordings.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordingSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          urlToRetrieveAuthedRecording: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL used to access authenticated call recordings.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordingSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
