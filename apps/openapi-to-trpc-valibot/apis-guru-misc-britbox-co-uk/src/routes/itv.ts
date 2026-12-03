import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  ItemClipFilesListSchema,
  ItemDownloadableListSchema,
  ItemListSchema,
  ItvBillingHistorySchema,
  ItvCardDetailsSchema,
  ItvCurrentSubscriptionSchema,
  ItvEntitlementCurrentSchema,
  ItvEntitlementsHistorySchema,
  ItvFeatureFlagSchema,
  ItvGetDiscountResponseSchema,
  ItvHadEntitlementSchema,
  ItvPlansSchema,
  ItvProfileTokenSchema,
  ItvPurchaseSchema,
  ItvPurchaseStrongResponseSchema,
  ItvPurchaseWithOfferResponseSchema,
  ItvSubscriptionFullPriceRenewalSchema,
  ItvSubscriptionStateSchema,
  ItvSubscriptionStatusResponseSchema,
  ItvUpdateIntentStrongResponseSchema,
  ItvVoucherSchema,
  PageSchema,
  RokuPlansSchema,
} from '../components'

const t = initTRPC.create()

export const itvRouter = t.router({
  postItvBillinghistoryPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .output(ItvBillingHistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvCardsPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        cardToken: v.pipe(v.string(), v.description('The credit card token.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvCardsPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .output(ItvCardDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangeemail: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        email: v.pipe(v.string(), v.description('New email address for account/profile.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangemarketing: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        emailOptIn: v.pipe(
          v.boolean(),
          v.description('Updated marketing preferences for account/profile.'),
        ),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvDeleteaccount: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsCurrent: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvEntitlementCurrentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsHistory: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvEntitlementsHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvFeatureFlagFeature: t.procedure
    .input(v.object({ feature: v.string(), lang: v.optional(v.string()) }))
    .output(ItvFeatureFlagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvGooglepaySubscription: t.procedure
    .input(
      v.object({
        lang: v.optional(v.string()),
        purchaseToken: v.pipe(v.string(), v.description('the unique identifier for this purchase')),
        subscriptionItem: v.pipe(
          v.string(),
          v.description('the SKU of the item from the play console'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvHadEntitlements: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvHadEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsClips: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        ids: v.pipe(v.string(), v.description('Comma-separated list of AXIS item ids.')),
      }),
    )
    .output(ItemClipFilesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsDownloadable: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        ids: v.pipe(v.string(), v.description('Comma-separated list of AXIS item ids.')),
      }),
    )
    .output(ItemDownloadableListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvItemsummaryExternalId: t.procedure.input(v.object({ externalId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItvPage: t.procedure
    .input(
      v.object({
        path: v.string(),
        list_page_size: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          12,
        ),
        list_page_size_large: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          50,
        ),
        max_list_prefetch: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(15),
          ),
          2,
        ),
        item_detail_expand: v.optional(v.picklist(['all', 'children', 'ancestors'])),
        item_detail_select_season: v.optional(v.picklist(['first', 'latest'])),
        text_entry_format: v.optional(v.picklist(['markdown', 'html']), 'markdown'),
        max_rating: v.optional(v.string()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPinauthorization: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        cookieType: v.optional(
          v.pipe(
            v.picklist(['Session', 'Persistent']),
            v.description(
              "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
            ),
          ),
        ),
        pin: v.pipe(v.string(), v.description('The 4-digit parental control pin.')),
        scopes: v.optional(
          v.pipe(
            v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
            v.description('The scope(s) of the token(s) required.'),
          ),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPlanPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPlansPlatform: t.procedure
    .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
    .output(ItvPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfile: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvProfile: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        dateOfBirth: v.optional(v.pipe(v.string(), v.description('The date of birth.'))),
        email: v.optional(v.pipe(v.string(), v.description('The email address.'))),
        firstName: v.optional(v.pipe(v.string(), v.description('Last name.'))),
        lastName: v.optional(v.pipe(v.string(), v.description('First name.'))),
        postcode: v.optional(v.pipe(v.string(), v.description('The postal code.'))),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
        title: v.optional(v.pipe(v.string(), v.description('The title.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfileRecommendationList: t.procedure
    .input(
      v.object({
        item_types: v.optional(
          v.array(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('item type name'))),
        ),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        page_size: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(50),
          ),
          12,
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvProfiletoken: t.procedure
    .input(
      v.object({
        lang: v.optional(v.string()),
        password: v.pipe(v.string(), v.description('The password.')),
      }),
    )
    .output(ItvProfileTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPurchasePlatform: t.procedure
    .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
    .output(ItvCurrentSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        cardToken: v.pipe(v.string(), v.description('The credit card token.')),
        planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
        voucher: v.optional(v.pipe(v.string(), v.description('A coupon/voucher for a discount.'))),
      }),
    )
    .output(ItvPurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItvPurchasePlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformStrong: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        paymentMethodFromToken: v.optional(
          v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
        ),
        paymentMethodId: v.optional(
          v.pipe(v.string(), v.description('A paymentMethodId from Stripe.')),
        ),
        planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
        voucher: v.optional(v.pipe(v.string(), v.description('A coupon/voucher for a discount.'))),
      }),
    )
    .output(ItvPurchaseStrongResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformWithoffer: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        couponId: v.pipe(
          v.string(),
          v.description(
            'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
          ),
        ),
        paymentMethodFromToken: v.optional(
          v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
        ),
        paymentMethodId: v.optional(
          v.pipe(v.string(), v.description('A paymentMethodId from Stripe.')),
        ),
        planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .output(ItvPurchaseWithOfferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvResubscribePlatform: t.procedure
    .input(v.object({ planId: v.string(), platform: v.string(), lang: v.optional(v.string()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvRokuPlans: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(RokuPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvRokuTransactionTransactionid: t.procedure
    .input(
      v.object({
        transactionid: v.string(),
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSaveOffer: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvGetDiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvSaveOffer: t.procedure
    .input(v.object({ lang: v.optional(v.string()), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionFullpricerenewal: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvSubscriptionFullPriceRenewalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionStatusPlatform: t.procedure
    .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
    .output(ItvSubscriptionStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionstate: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvSubscriptionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvUpcominginvoice: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(ItvGetDiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdateIntentStrongPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        paymentMethodFromToken: v.optional(
          v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
        ),
        paymentMethodId: v.optional(
          v.pipe(v.string(), v.description('The paymentMethodId from Stripe.')),
        ),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .output(ItvUpdateIntentStrongResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdatePaymentStrongPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        paymentMethodFromToken: v.optional(
          v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
        ),
        paymentMethodId: v.optional(
          v.pipe(v.string(), v.description('The paymentMethodId from Stripe.')),
        ),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvVoucherPlanIdVoucherId: t.procedure
    .input(v.object({ voucherId: v.string(), planId: v.string(), lang: v.optional(v.string()) }))
    .output(ItvVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvVoucherPlatform: t.procedure
    .input(
      v.object({
        platform: v.string(),
        lang: v.optional(v.string()),
        voucher: v.pipe(v.string(), v.description('The voucher.')),
      }),
    )
    .output(ItvVoucherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
