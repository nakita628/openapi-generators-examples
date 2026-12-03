import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(CompletedThirdPartyCallRequestSchema)
    .output(CompletedThirdPartyCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609RecordingsReady: t.procedure
    .input(MarkRecordingAsReadyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the height of the calling extension interface.'),
          v.metadata({ examples: [null] }),
        ),
        isReady: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension is ready for use.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the calling extension.'),
          v.metadata({ examples: [null] }),
        ),
        supportsCustomObjects: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension supports custom objects.'),
          v.metadata({ examples: [null] }),
        ),
        supportsInboundCalling: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension supports inbound calling.'),
          v.metadata({ examples: [null] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL associated with the calling extension.'),
          v.metadata({ examples: [null] }),
        ),
        usesCallingWindow: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension uses a separate calling window.'),
          v.metadata({ examples: [null] }),
        ),
        usesRemote: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension uses remote services.'),
          v.metadata({ examples: [null] }),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the width of the calling extension interface.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The height setting for the calling extension interface.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        isReady: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies whether the calling extension is ready for use.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the calling extension.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        supportsCustomObjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension supports custom objects.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        supportsInboundCalling: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension supports inbound calling.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL associated with the calling extension settings.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        usesCallingWindow: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension uses a calling window.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        usesRemote: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension uses a remote connection.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The width setting for the calling extension interface.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        isReady: v.pipe(
          v.boolean(),
          v.description('Indicates whether the channel connection settings are ready.'),
          v.metadata({ examples: [null] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL associated with the channel connection settings.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        isReady: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the channel connection settings are ready.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL for the channel connection settings.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        urlToRetrieveAuthedRecording: v.pipe(
          v.string(),
          v.description('The URL used to access authenticated call recordings.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        urlToRetrieveAuthedRecording: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL used to access authenticated call recordings.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
