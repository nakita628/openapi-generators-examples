import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AlertBaseInputSchema,
  AlertBatchCreateInputSchema,
  AlertCreateInputSchema,
  AlertSchema,
  AlertsSchema,
  ChargeFilterResponseSchema,
  ChargeFiltersPaginatedSchema,
  ChargeOverridableInputSchema,
  ChargePropertiesSchema,
  ChargeSchema,
  ChargesPaginatedSchema,
  FixedChargeOverridableInputSchema,
  FixedChargeSchema,
  FixedChargesPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  LifetimeUsageSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  PlanOverridesObjectSchema,
  SubscriptionActivationRuleInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionEntitlementsSchema,
  SubscriptionExtendedSchema,
  SubscriptionsPaginatedSchema,
  UsageThresholdInputSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my_sub_1234567890'] }),
          ),
          plan_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['premium'] }),
          ),
          overridden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          'status[]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['active', 'canceled', 'incomplete', 'pending', 'terminated']),
            ).annotate({ jsonSchemaExamples: [['active', 'pending']] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionCreateInputSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          status: Schema.Literals(['active', 'terminated', 'pending', 'canceled', 'incomplete'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionExtendedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          status: Schema.Literals(['active', 'pending'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          subscription: Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
                jsonSchemaExamples: ['Repository B'],
              }),
            ),
            ending_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
                jsonSchemaExamples: ['2022-10-08T00:00:00Z'],
              }),
            ),
            subscription_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
              }),
            ),
            plan_overrides: Schema.optionalKey(
              PlanOverridesObjectSchema.annotate({
                description:
                  'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
              }),
            ),
            invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
            payment_method: Schema.optionalKey(
              PaymentMethodReferenceSchema.annotate({
                description: 'Optional payment method to use for processing subscription payments.',
              }),
            ),
            consolidate_invoice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
                jsonSchemaExamples: [false],
              }),
            ),
            billing_entity_code: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
                jsonSchemaExamples: ['default'],
              }),
            ),
            on_termination_credit_note: Schema.optionalKey(
              Schema.Literals(['credit', 'refund', 'offset', 'skip']).annotate({
                description:
                  'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
                jsonSchemaExamples: ['credit'],
              }),
            ),
            on_termination_invoice: Schema.optionalKey(
              Schema.Literals(['generate', 'skip']).annotate({
                description:
                  'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
                jsonSchemaExamples: ['generate'],
              }),
            ),
            purchase_order_number: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
                jsonSchemaExamples: ['PO-123'],
              }),
            ),
            payment_term: Schema.optionalKey(
              Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
                description:
                  "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
              }),
            ),
            progressive_billing_disabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
              jsonSchemaExamples: [true],
            }),
            usage_thresholds: Schema.optionalKey(
              Schema.Array(UsageThresholdInputSchema).annotate({
                description:
                  'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
              }),
            ),
            activation_rules: Schema.optionalKey(
              Schema.Array(SubscriptionActivationRuleInputSchema).annotate({
                description:
                  'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('active'))).annotate(
            { jsonSchemaExamples: ['incomplete'] },
          ),
          on_termination_credit_note: Schema.optionalKey(
            Schema.Literals(['credit', 'refund', 'offset', 'skip']).annotate({
              jsonSchemaExamples: ['credit'],
            }),
          ),
          on_termination_invoice: Schema.optionalKey(
            Schema.Literals(['generate', 'skip']).annotate({ jsonSchemaExamples: ['generate'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LifetimeUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          lifetime_usage: Schema.Struct({
            external_historical_usage_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The historical usage amount in cents for the subscription (provided by your own application).',
              jsonSchemaExamples: [100],
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LifetimeUsageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          body: Schema.Union([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([AlertSchema, AlertsSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage_threshold_alert'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage_threshold_alert'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          alert: (() => {
            const M0 = AlertBaseInputSchema
            const M1 = Schema.Struct({
              billable_metric_code: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                  jsonSchemaExamples: ['storage_usage'],
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage_threshold_alert'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionEntitlementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          entitlements: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(
                Schema.String,
                Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Boolean, Schema.String]),
              ).annotate({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
            ).annotate({
              description:
                'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
              jsonSchemaExamples: [
                { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionEntitlementsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionEntitlementsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          privilege_code: Schema.String.annotate({ jsonSchemaExamples: ['max_admins'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionEntitlementsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          charge: ChargeOverridableInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFiltersPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          filter: Schema.Struct({
            cascade_updates: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
                jsonSchemaExamples: [true],
              }),
            ),
            invoice_display_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
                jsonSchemaExamples: ['AWS'],
              }),
            ),
            properties: Schema.optionalKey(
              ChargePropertiesSchema.annotate({
                description: 'List of all thresholds utilized for calculating the charge.',
              }),
            ),
            values: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              jsonSchemaExamples: [{ region: ['us-east-1'] }],
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          filter: Schema.Struct({
            cascade_updates: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
                jsonSchemaExamples: [true],
              }),
            ),
            invoice_display_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
                jsonSchemaExamples: ['AWS'],
              }),
            ),
            properties: Schema.optionalKey(
              ChargePropertiesSchema.annotate({
                description: 'List of all thresholds utilized for calculating the charge.',
              }),
            ),
            values: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
                description:
                  'List of possible filter values. The key and values must match one of the billable metric filters.',
                jsonSchemaExamples: [{ region: ['us-east-1'] }],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
          fixed_charge: FixedChargeOverridableInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
