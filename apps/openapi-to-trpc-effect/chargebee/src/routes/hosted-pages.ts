import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { HostedPageSchema } from '../components'

const t = initTRPC.create()

export const hostedPagesRouter = t.router({
  postHostedPagesCheckoutOneTimeForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesExtendSubscription: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesEvents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Event was processed successfully.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCheckoutGiftForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHostedPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              jsonSchemaExamples: ['Edi69nxpu6BeGBd9Fjcd0tqCSwb0sRcuKa'],
              jsonSchemaDeprecated: false,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]).annotate({
                  description:
                    '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]).annotate({
                  description:
                    '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]).annotate({
                  description:
                    '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]).annotate({
                  description:
                    '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['checkout_new'], jsonSchemaDeprecated: false }),
          ),
          state: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'created',
                  'requested',
                  'succeeded',
                  'cancelled',
                  'acknowledged',
                ]).annotate({
                  description:
                    '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'created',
                  'requested',
                  'succeeded',
                  'cancelled',
                  'acknowledged',
                ]).annotate({
                  description:
                    '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'created',
                  'requested',
                  'succeeded',
                  'cancelled',
                  'acknowledged',
                ]).annotate({
                  description:
                    '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'created',
                  'requested',
                  'succeeded',
                  'cancelled',
                  'acknowledged',
                ]).annotate({
                  description:
                    '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['succeeded'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1490784813'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              hosted_page: HostedPageSchema.annotate({
                description: 'Resource object representing hosted_page',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesViewVoucher: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCollectNow: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesAcceptQuote: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCheckoutNewForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesClaimGift: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCheckoutExistingForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesPreCancel: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesHostedPageIdAcknowledge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'hosted-page-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesRetrieveAgreementPdf: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHostedPagesHostedPageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'hosted-page-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesManagePaymentSources: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosted_page: HostedPageSchema.annotate({
            description: 'Resource object representing hosted_page\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
