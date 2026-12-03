import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CardActionsSchema,
  CardDisplayBodySchema,
  CardFetchBodyPatchSchema,
  CardFetchBodySchema,
  CardMigrateViewsResponseSchema,
  IntegratorCardPayloadResponseSchema,
  PublicCardListResponseSchema,
  PublicCardResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsCardsDev202609SampleResponse: t.procedure
    .output(IntegratorCardPayloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppId: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(PublicCardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        actions: CardActionsSchema,
        display: CardDisplayBodySchema,
        fetch: CardFetchBodySchema,
        title: z
          .string()
          .meta({
            description: 'The top-level title for this card. Displayed to users in the CRM UI.',
            examples: [null],
          }),
      }),
    )
    .output(PublicCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppIdViewsMigrate: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        allowDuplicateAppCardIds: z
          .boolean()
          .meta({
            description:
              'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
            examples: [null],
          }),
        appCardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
            examples: [null],
          }),
        helpdeskAppCardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
            examples: [null],
          })
          .exactOptional(),
        legacyCrmCardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
            examples: [null],
          }),
        tabAppCardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CardMigrateViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        cardId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicCardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        cardId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        cardId: z.string().meta({ examples: [null] }),
        actions: CardActionsSchema.exactOptional(),
        display: CardDisplayBodySchema.exactOptional(),
        fetch: CardFetchBodyPatchSchema.exactOptional(),
        title: z
          .string()
          .meta({
            description: 'The top-level title for this card. Displayed to users in the CRM UI.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PublicCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
