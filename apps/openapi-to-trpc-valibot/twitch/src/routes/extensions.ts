import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        extension_id: v.string(),
        id: v.optional(v.array(v.string())),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetExtensionTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsConfigurations: t.procedure
    .input(
      v.object({
        broadcaster_id: v.optional(v.string()),
        extension_id: v.string(),
        segment: v.picklist(['broadcaster', 'developer', 'global']),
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
      v.object({
        broadcaster_id: v.string(),
        extension_id: v.pipe(v.string(), v.description('The ID of the extension to update.')),
        extension_version: v.pipe(
          v.string(),
          v.description('The version of the extension to update.'),
        ),
        required_configuration: v.pipe(
          v.string(),
          v.description('The required\\_configuration string to use with the extension.'),
        ),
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
      v.object({
        extension_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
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
    .input(
      v.object({
        extension_id: v.string(),
        delay: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CreateExtensionSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsChat: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        text: v.pipe(
          v.string(),
          v.description('The message. The message may contain a maximum of 280 characters.'),
        ),
        extension_id: v.pipe(
          v.string(),
          v.description('The ID of the extension that’s sending the chat message.'),
        ),
        extension_version: v.pipe(v.string(), v.description('The extension’s version number.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensions: t.procedure
    .input(v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }))
    .output(GetExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsReleased: t.procedure
    .input(v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }))
    .output(GetReleasedExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
