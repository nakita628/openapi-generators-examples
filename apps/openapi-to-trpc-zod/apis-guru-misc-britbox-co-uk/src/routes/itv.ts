import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .output(ItvBillingHistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvCardsPlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        cardToken: z.string().meta({ description: 'The credit card token.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvCardsPlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .output(ItvCardDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangeemail: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        email: z.string().meta({ description: 'New email address for account/profile.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangemarketing: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        emailOptIn: z
          .boolean()
          .meta({ description: 'Updated marketing preferences for account/profile.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvDeleteaccount: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsCurrent: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvEntitlementCurrentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsHistory: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvEntitlementsHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvFeatureFlagFeature: t.procedure
    .input(z.object({ feature: z.string(), lang: z.string().exactOptional() }))
    .output(ItvFeatureFlagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvGooglepaySubscription: t.procedure
    .input(
      z.object({
        lang: z.string().exactOptional(),
        purchaseToken: z.string().meta({ description: 'the unique identifier for this purchase' }),
        subscriptionItem: z
          .string()
          .meta({ description: 'the SKU of the item from the play console' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvHadEntitlements: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvHadEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsClips: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        ids: z.string().meta({ description: 'Comma-separated list of AXIS item ids.' }),
      }),
    )
    .output(ItemClipFilesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsDownloadable: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        ids: z.string().meta({ description: 'Comma-separated list of AXIS item ids.' }),
      }),
    )
    .output(ItemDownloadableListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvItemsummaryExternalId: t.procedure.input(z.object({ externalId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItvPage: t.procedure
    .input(
      z.object({
        path: z.string(),
        list_page_size: z.int32().min(1).max(100).default(12).exactOptional(),
        list_page_size_large: z.int32().min(1).max(100).default(50).exactOptional(),
        max_list_prefetch: z.int32().min(0).max(15).default(2).exactOptional(),
        item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
        item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
        text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
        max_rating: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPinauthorization: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        cookieType: z
          .enum(['Session', 'Persistent'])
          .meta({
            description:
              "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
          })
          .exactOptional(),
        pin: z.string().meta({ description: 'The 4-digit parental control pin.' }),
        scopes: z
          .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
          .meta({ description: 'The scope(s) of the token(s) required.' })
          .exactOptional(),
      }),
    )
    .output(z.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPlanPlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPlansPlatform: t.procedure
    .input(z.object({ platform: z.string(), lang: z.string().exactOptional() }))
    .output(ItvPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfile: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvProfile: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        dateOfBirth: z.string().meta({ description: 'The date of birth.' }).exactOptional(),
        email: z.string().meta({ description: 'The email address.' }).exactOptional(),
        firstName: z.string().meta({ description: 'Last name.' }).exactOptional(),
        lastName: z.string().meta({ description: 'First name.' }).exactOptional(),
        postcode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
        title: z.string().meta({ description: 'The title.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfileRecommendationList: t.procedure
    .input(
      z.object({
        item_types: z
          .array(z.string().min(1).meta({ description: 'item type name' }))
          .exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(50).default(12).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvProfiletoken: t.procedure
    .input(
      z.object({
        lang: z.string().exactOptional(),
        password: z.string().meta({ description: 'The password.' }),
      }),
    )
    .output(ItvProfileTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPurchasePlatform: t.procedure
    .input(z.object({ platform: z.string(), lang: z.string().exactOptional() }))
    .output(ItvCurrentSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        cardToken: z.string().meta({ description: 'The credit card token.' }),
        planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
        voucher: z
          .string()
          .meta({ description: 'A coupon/voucher for a discount.' })
          .exactOptional(),
      }),
    )
    .output(ItvPurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItvPurchasePlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformStrong: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        paymentMethodFromToken: z
          .string()
          .meta({ description: 'A paymentMethodFromToken.' })
          .exactOptional(),
        paymentMethodId: z
          .string()
          .meta({ description: 'A paymentMethodId from Stripe.' })
          .exactOptional(),
        planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
        voucher: z
          .string()
          .meta({ description: 'A coupon/voucher for a discount.' })
          .exactOptional(),
      }),
    )
    .output(ItvPurchaseStrongResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformWithoffer: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        couponId: z
          .string()
          .meta({
            description:
              'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
          }),
        paymentMethodFromToken: z
          .string()
          .meta({ description: 'A paymentMethodFromToken.' })
          .exactOptional(),
        paymentMethodId: z
          .string()
          .meta({ description: 'A paymentMethodId from Stripe.' })
          .exactOptional(),
        planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .output(ItvPurchaseWithOfferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvResubscribePlatform: t.procedure
    .input(z.object({ planId: z.string(), platform: z.string(), lang: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvRokuPlans: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(RokuPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvRokuTransactionTransactionid: t.procedure
    .input(
      z.object({
        transactionid: z.string(),
        lang: z.string().exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSaveOffer: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvGetDiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvSaveOffer: t.procedure
    .input(z.object({ lang: z.string().exactOptional(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionFullpricerenewal: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvSubscriptionFullPriceRenewalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionStatusPlatform: t.procedure
    .input(z.object({ platform: z.string(), lang: z.string().exactOptional() }))
    .output(ItvSubscriptionStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionstate: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvSubscriptionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvUpcominginvoice: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(ItvGetDiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdateIntentStrongPlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        paymentMethodFromToken: z
          .string()
          .meta({ description: 'A paymentMethodFromToken.' })
          .exactOptional(),
        paymentMethodId: z
          .string()
          .meta({ description: 'The paymentMethodId from Stripe.' })
          .exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .output(ItvUpdateIntentStrongResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdatePaymentStrongPlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        paymentMethodFromToken: z
          .string()
          .meta({ description: 'A paymentMethodFromToken.' })
          .exactOptional(),
        paymentMethodId: z
          .string()
          .meta({ description: 'The paymentMethodId from Stripe.' })
          .exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvVoucherPlanIdVoucherId: t.procedure
    .input(
      z.object({ voucherId: z.string(), planId: z.string(), lang: z.string().exactOptional() }),
    )
    .output(ItvVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvVoucherPlatform: t.procedure
    .input(
      z.object({
        platform: z.string(),
        lang: z.string().exactOptional(),
        voucher: z.string().meta({ description: 'The voucher.' }),
      }),
    )
    .output(ItvVoucherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
