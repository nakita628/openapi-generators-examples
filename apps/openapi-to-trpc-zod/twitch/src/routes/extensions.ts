import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        extension_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetExtensionTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsConfigurations: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string().exactOptional(),
        extension_id: z.string(),
        segment: z.enum(['broadcaster', 'developer', 'global']),
      }),
    )
    .output(GetExtensionConfigurationSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsConfigurations: t.procedure
    .input(SetExtensionConfigurationSegmentBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsRequiredConfiguration: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        extension_id: z.string().meta({ description: 'The ID of the extension to update.' }),
        extension_version: z
          .string()
          .meta({ description: 'The version of the extension to update.' }),
        required_configuration: z
          .string()
          .meta({ description: 'The required\\_configuration string to use with the extension.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsPubsub: t.procedure.input(SendExtensionPubSubMessageBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtensionsLive: t.procedure
    .input(
      z.object({
        extension_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetExtensionLiveChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsJwtSecrets: t.procedure.output(GetExtensionSecretsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtensionsJwtSecrets: t.procedure
    .input(z.object({ extension_id: z.string(), delay: z.int32().exactOptional() }))
    .output(CreateExtensionSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsChat: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        text: z
          .string()
          .meta({
            description: 'The message. The message may contain a maximum of 280 characters.',
          }),
        extension_id: z
          .string()
          .meta({ description: 'The ID of the extension that’s sending the chat message.' }),
        extension_version: z.string().meta({ description: 'The extension’s version number.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensions: t.procedure
    .input(z.object({ extension_id: z.string(), extension_version: z.string().exactOptional() }))
    .output(GetExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsReleased: t.procedure
    .input(z.object({ extension_id: z.string(), extension_version: z.string().exactOptional() }))
    .output(GetReleasedExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
