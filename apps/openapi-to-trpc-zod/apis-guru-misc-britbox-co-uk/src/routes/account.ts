import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountDevicesSchema,
  AccountNonceSchema,
  AccountSchema,
  AddressSchema,
  BookmarkSchema,
  DeviceSchema,
  EntitlementSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  PaymentMethodSchema,
  ProfileDetailSchema,
  ProfileSummarySchema,
  PurchaseSchema,
  UserRatingSchema,
  WatchedSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccount: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        address: AddressSchema.exactOptional(),
        defaultPaymentInstrumentId: z
          .string()
          .meta({
            description:
              'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
          })
          .exactOptional(),
        defaultPaymentMethodId: z
          .string()
          .meta({
            description: 'The id of the payment method to use by default for account transactions.',
          })
          .exactOptional(),
        firstName: z
          .string()
          .meta({ description: 'The first name of the account holder.' })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ description: 'The last name of the account holder.' })
          .exactOptional(),
        minRatingPlaybackGuard: z
          .string()
          .meta({
            description:
              'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
          })
          .exactOptional(),
        segments: z
          .array(z.string())
          .meta({ description: 'The segments an account should be placed under' })
          .exactOptional(),
        trackingEnabled: z
          .boolean()
          .meta({
            description: 'Whether usage tracking is associated with an account or anonymous.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethods: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(PaymentMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingMethods: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        makeDefault: z
          .boolean()
          .meta({
            description:
              'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
          }),
        type: z.literal('Card').meta({ description: 'The type of payment method.' }),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethodsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingMethodsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingPurchases: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(PurchaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingPurchases: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        itemId: z
          .string()
          .meta({
            description:
              'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
          })
          .exactOptional(),
        offerId: z
          .string()
          .meta({
            description:
              'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
          })
          .exactOptional(),
        paymentMethodId: z
          .string()
          .meta({
            description:
              'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
          })
          .exactOptional(),
        planId: z
          .string()
          .meta({ description: 'The identifier of the plan to purchase.' })
          .exactOptional(),
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountBillingSubscriptionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        planId: z.string().exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingSubscriptionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevices: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(AccountDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevices: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique identifier for this device e.g. serial number.' }),
        name: z.string().meta({ description: 'A human recognisable name for this device.' }),
        type: z.string().meta({ description: 'The device type e.g. web_browser.' }),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevicesAuthorization: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        code: z.string().meta({ description: 'The generated device authorization code.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountDevicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountDevicesIdName: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEntitlements: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(EntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideos: t.procedure
    .input(
      z.object({
        id: z.string(),
        delivery: z.array(z.enum(['stream', 'progressive', 'download'])),
        resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(MediaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideosGuarded: t.procedure
    .input(
      z.object({
        id: z.string(),
        delivery: z.array(z.enum(['stream', 'progressive', 'download'])),
        resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(MediaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNonce: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(AccountNonceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPassword: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        password: z.string().meta({ description: 'The new password for the account.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPin: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        pin: z.string().meta({ description: 'The new pin to set.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfile: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(ProfileDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarks: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.iso.datetime({ offset: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarksList: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).exactOptional(),
        page_size: z.int32().min(1).max(50).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
          .exactOptional(),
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
  getAccountProfileBookmarksItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileBookmarksItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileBookmarksItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileContinueWatchingList: t.procedure
    .input(
      z.object({
        show_item_type: z.enum(['episode', 'season', 'show']).default('episode').exactOptional(),
        include: z
          .array(z.enum(['episode', 'season', 'show']))
          .default([])
          .exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(50).default(12).exactOptional(),
        max_rating: z.string().exactOptional(),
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
  getAccountProfileItemsItemIdNext: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        max_rating: z.string().exactOptional(),
        expand: z.enum(['parent', 'ancestors']).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(NextPlaybackItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatings: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatingsList: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(50).default(12).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        order_by: z.enum(['date-added', 'date-modified']).default('date-added').exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
          .exactOptional(),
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
  getAccountProfileRatingsItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(UserRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileRatingsItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        rating: z.int32().min(1).max(10),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(UserRatingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatched: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.record(z.string(), WatchedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileWatched: t.procedure
    .input(
      z.object({
        item_ids: z
          .array(z.string().min(1).meta({ description: 'itemId to delete' }))
          .min(1)
          .exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatchedList: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(50).default(12).exactOptional(),
        completed: z.boolean().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        order_by: z.enum(['date-added', 'date-modified']).default('date-added').exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
          .exactOptional(),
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
  getAccountProfileWatchedItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(WatchedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileWatchedItemId: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        position: z.int32().min(0),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(WatchedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProfiles: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
          })
          .exactOptional(),
        name: z.string().min(1).meta({ description: 'The unique name of the profile.' }),
        pinEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
          })
          .exactOptional(),
        purchaseEnabled: z
          .boolean()
          .default(true)
          .meta({
            description: 'Whether the profile can make purchases with the account payment options.',
          })
          .exactOptional(),
        segments: z
          .array(z.string())
          .meta({ description: 'The segments a profile should be placed under' })
          .exactOptional(),
      }),
    )
    .output(ProfileDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(ProfileSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountProfilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        heroAutoplay: z
          .boolean()
          .meta({ description: 'Sets the Hero row clip auto playback enabled' })
          .exactOptional(),
        heroWithAudio: z
          .boolean()
          .meta({ description: 'Sets the Hero row clip auto playback audio enabled' })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ description: 'The unique name of the profile.' })
          .exactOptional(),
        pinEnabled: z
          .boolean()
          .meta({
            description:
              'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
          })
          .exactOptional(),
        purchaseEnabled: z
          .boolean()
          .meta({
            description: 'Whether the profile can make purchases with the account payment options.',
          })
          .exactOptional(),
        segments: z
          .array(z.string())
          .meta({ description: 'The segments a profile should be placed under' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRequestEmailVerification: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
