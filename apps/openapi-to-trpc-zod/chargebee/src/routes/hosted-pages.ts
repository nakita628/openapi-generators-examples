import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HostedPageSchema } from '../components'

const t = initTRPC.create()

export const hostedPagesRouter = t.router({
  postHostedPagesCheckoutOneTimeForItems: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesExtendSubscription: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesEvents: t.procedure
    .output(
      z
        .object({
          success: z
            .boolean()
            .meta({
              description: 'Event was processed successfully.\n',
              examples: [null],
              deprecated: false,
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCheckoutGiftForItems: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHostedPages: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['Edi69nxpu6BeGBd9Fjcd0tqCSwb0sRcuKa'], deprecated: false })
          .exactOptional(),
        type: z
          .object({
            is: z
              .enum([
                'checkout_new',
                'checkout_existing',
                'manage_payment_sources',
                'collect_now',
                'extend_subscription',
                'checkout_one_time',
                'pre_cancel',
                'view_voucher',
                'accept_quote',
              ])
              .meta({
                description:
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
                'checkout_new',
                'checkout_existing',
                'manage_payment_sources',
                'collect_now',
                'extend_subscription',
                'checkout_one_time',
                'pre_cancel',
                'view_voucher',
                'accept_quote',
              ])
              .meta({
                description:
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
                'checkout_new',
                'checkout_existing',
                'manage_payment_sources',
                'collect_now',
                'extend_subscription',
                'checkout_one_time',
                'pre_cancel',
                'view_voucher',
                'accept_quote',
              ])
              .meta({
                description:
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
                'checkout_new',
                'checkout_existing',
                'manage_payment_sources',
                'collect_now',
                'extend_subscription',
                'checkout_one_time',
                'pre_cancel',
                'view_voucher',
                'accept_quote',
              ])
              .meta({
                description:
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['checkout_new'], deprecated: false })
          .exactOptional(),
        state: z
          .object({
            is: z
              .enum(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged'])
              .meta({
                description:
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged'])
              .meta({
                description:
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged'])
              .meta({
                description:
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged'])
              .meta({
                description:
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['succeeded'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1490784813'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  hosted_page: HostedPageSchema.meta({
                    description: 'Resource object representing hosted_page',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesViewVoucher: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCollectNow: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesAcceptQuote: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCheckoutNewForItems: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesClaimGift: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesCheckoutExistingForItems: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesPreCancel: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesHostedPageIdAcknowledge: t.procedure
    .input(z.object({ 'hosted-page-id': z.string() }))
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesRetrieveAgreementPdf: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHostedPagesHostedPageId: t.procedure
    .input(z.object({ 'hosted-page-id': z.string() }))
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHostedPagesManagePaymentSources: t.procedure
    .output(
      z
        .object({
          hosted_page: HostedPageSchema.meta({
            description: 'Resource object representing hosted_page\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
