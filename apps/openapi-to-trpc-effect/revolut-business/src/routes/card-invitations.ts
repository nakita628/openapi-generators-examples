import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BusinessMerchantCategorySchema,
  CardInvitationCreatedResponseSchema,
  CardInvitationResponseSchema,
  CardInvitationStateSchema,
  CardInvitationUpdatedResponseSchema,
  CardInvitationsResponseSchema,
  MccControlsSchemaSchema,
  MerchantControlsSchemaSchema,
  SpendingLimitsSchemaSchema,
  SpendingPeriodSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const cardInvitationsRouter = t.router({
  getCardInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(
            Schema.withDecodingDefault(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          state: Schema.optionalKey(
            Schema.Array(CardInvitationStateSchema).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CardInvitationsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({
            description:
              'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
          }),
          expiry_period: Schema.String.check(Schema.isPattern(/^P\d+D$/))
            .pipe(Schema.withDecodingDefault(Effect.succeed('P90D')))
            .annotate({
              description:
                "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
              jsonSchemaExamples: ['P3D'],
            }),
          holder_id: Schema.String.check(Schema.isUUID()).annotate({
            description:
              "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
          }),
          virtual: Schema.Literal(true).annotate({
            description:
              'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
          }),
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('Virtual')))
            .annotate({
              description:
                "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
            }),
          spending_limits: Schema.optionalKey(
            SpendingLimitsSchemaSchema.annotate({
              description:
                'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
            }),
          ),
          spending_period: Schema.optionalKey(
            SpendingPeriodSchemaSchema.annotate({
              description:
                "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
            }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(BusinessMerchantCategorySchema).annotate({
              description:
                'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
            }),
          ),
          merchant_controls: Schema.optionalKey(
            MerchantControlsSchemaSchema.annotate({
              description:
                'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
            }),
          ),
          mcc_controls: Schema.optionalKey(
            MccControlsSchemaSchema.annotate({
              description:
                'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            }),
          ),
          countries: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
                jsonSchemaExamples: ['GB'],
              }),
            ).annotate({
              description:
                'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            }),
          ),
          accounts: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardInvitationCreatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardInvitationsCardInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ card_invitation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardInvitationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCardInvitationsCardInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_invitation_id: Schema.String.check(Schema.isUUID()),
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          )
            .pipe(
              Schema.withDecodingDefault(Effect.succeed("Default label according to card's type")),
            )
            .annotate({
              description:
                "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
            }),
          spending_limits: Schema.optionalKey(
            SpendingLimitsSchemaSchema.annotate({
              description:
                'All spending limits to be set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.',
            }),
          ),
          spending_period: Schema.optionalKey(
            SpendingPeriodSchemaSchema.annotate({
              description:
                "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
            }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(BusinessMerchantCategorySchema).annotate({
              description:
                'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
            }),
          ),
          merchant_controls: Schema.optionalKey(
            MerchantControlsSchemaSchema.annotate({
              description:
                'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
            }),
          ),
          mcc_controls: Schema.optionalKey(
            Schema.NullOr(MccControlsSchemaSchema).annotate({
              description:
                'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            }),
          ),
          countries: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
                jsonSchemaExamples: ['GB'],
              }),
            ).annotate({
              description:
                'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            }),
          ),
          accounts: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardInvitationUpdatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardInvitationsCardInvitationIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ card_invitation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
