import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        actions: CardActionsSchema,
        display: CardDisplayBodySchema,
        fetch: CardFetchBodySchema,
        title: v.pipe(
          v.string(),
          v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppIdViewsMigrate: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        allowDuplicateAppCardIds: v.pipe(
          v.boolean(),
          v.description(
            'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
          ),
          v.metadata({ examples: [null] }),
        ),
        appCardId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
        helpdeskAppCardId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        legacyCrmCardId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
        tabAppCardId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CardMigrateViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicCardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        actions: v.optional(CardActionsSchema),
        display: v.optional(CardDisplayBodySchema),
        fetch: v.optional(CardFetchBodyPatchSchema),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
