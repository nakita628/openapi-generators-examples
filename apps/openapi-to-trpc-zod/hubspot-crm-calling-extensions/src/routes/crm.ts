import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        height: z
          .int32()
          .meta({
            description: 'Specifies the height of the calling extension interface.',
            examples: [null],
          }),
        isReady: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension is ready for use.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the calling extension.', examples: [null] }),
        supportsCustomObjects: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports custom objects.',
            examples: [null],
          }),
        supportsInboundCalling: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports inbound calling.',
            examples: [null],
          }),
        url: z
          .string()
          .meta({
            description: 'The URL associated with the calling extension.',
            examples: [null],
          }),
        usesCallingWindow: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses a separate calling window.',
            examples: [null],
          }),
        usesRemote: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses remote services.',
            examples: [null],
          }),
        width: z
          .int32()
          .meta({
            description: 'Specifies the width of the calling extension interface.',
            examples: [null],
          }),
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        height: z
          .int32()
          .meta({
            description: 'The height setting for the calling extension interface.',
            examples: [null],
          })
          .exactOptional(),
        isReady: z
          .boolean()
          .meta({
            description: 'Specifies whether the calling extension is ready for use.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the calling extension.', examples: [null] })
          .exactOptional(),
        supportsCustomObjects: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports custom objects.',
            examples: [null],
          })
          .exactOptional(),
        supportsInboundCalling: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports inbound calling.',
            examples: [null],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL associated with the calling extension settings.',
            examples: [null],
          })
          .exactOptional(),
        usesCallingWindow: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses a calling window.',
            examples: [null],
          })
          .exactOptional(),
        usesRemote: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses a remote connection.',
            examples: [null],
          })
          .exactOptional(),
        width: z
          .int32()
          .meta({
            description: 'The width setting for the calling extension interface.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(ChannelConnectionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        isReady: z
          .boolean()
          .meta({
            description: 'Indicates whether the channel connection settings are ready.',
            examples: [null],
          }),
        url: z
          .string()
          .meta({
            description: 'The URL associated with the channel connection settings.',
            examples: [null],
          }),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        isReady: z
          .boolean()
          .meta({
            description: 'Indicates whether the channel connection settings are ready.',
            examples: [null],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL for the channel connection settings.', examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(RecordingSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        urlToRetrieveAuthedRecording: z
          .string()
          .meta({
            description: 'The URL used to access authenticated call recordings.',
            examples: [null],
          }),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        urlToRetrieveAuthedRecording: z
          .string()
          .meta({
            description: 'The URL used to access authenticated call recordings.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
