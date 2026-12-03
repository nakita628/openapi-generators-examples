import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccount: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
          address: AddressSchema,
          defaultPaymentInstrumentId: v.pipe(
            v.string(),
            v.description(
              'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
            ),
          ),
          defaultPaymentMethodId: v.pipe(
            v.string(),
            v.description(
              'The id of the payment method to use by default for account transactions.',
            ),
          ),
          firstName: v.pipe(v.string(), v.description('The first name of the account holder.')),
          lastName: v.pipe(v.string(), v.description('The last name of the account holder.')),
          minRatingPlaybackGuard: v.pipe(
            v.string(),
            v.description(
              'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
            ),
          ),
          segments: v.pipe(
            v.array(v.string()),
            v.description('The segments an account should be placed under'),
          ),
          trackingEnabled: v.pipe(
            v.boolean(),
            v.description('Whether usage tracking is associated with an account or anonymous.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethods: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(v.array(PaymentMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingMethods: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        makeDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
            ),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
          ),
        ),
        type: v.pipe(v.literal('Card'), v.description('The type of payment method.')),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethodsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingMethodsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingPurchases: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(v.array(PurchaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingPurchases: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
          itemId: v.pipe(
            v.string(),
            v.description(
              'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
            ),
          ),
          offerId: v.pipe(
            v.string(),
            v.description(
              'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
            ),
          ),
          paymentMethodId: v.pipe(
            v.string(),
            v.description(
              'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
            ),
          ),
          planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
        }),
      ),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountBillingSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        planId: v.optional(v.string()),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevices: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(AccountDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevices: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this device e.g. serial number.'),
        ),
        name: v.pipe(v.string(), v.description('A human recognisable name for this device.')),
        type: v.pipe(v.string(), v.description('The device type e.g. web_browser.')),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevicesAuthorization: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        code: v.pipe(v.string(), v.description('The generated device authorization code.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevicesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountDevicesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountDevicesIdName: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEntitlements: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(v.array(EntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideos: t.procedure
    .input(
      v.object({
        id: v.string(),
        delivery: v.array(v.picklist(['stream', 'progressive', 'download'])),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(v.array(v.picklist(['mp4', 'mpd', 'hls', 'external']))),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.array(MediaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideosGuarded: t.procedure
    .input(
      v.object({
        id: v.string(),
        delivery: v.array(v.picklist(['stream', 'progressive', 'download'])),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(v.array(v.picklist(['mp4', 'mpd', 'hls', 'external']))),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.array(MediaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNonce: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(AccountNonceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPassword: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        password: v.pipe(v.string(), v.description('The new password for the account.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPin: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        pin: v.pipe(v.string(), v.description('The new pin to set.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfile: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(ProfileDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarks: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarksList: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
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
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
  getAccountProfileBookmarksItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileBookmarksItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileBookmarksItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileContinueWatchingList: t.procedure
    .input(
      v.object({
        show_item_type: v.optional(v.picklist(['episode', 'season', 'show']), 'episode'),
        include: v.optional(v.array(v.picklist(['episode', 'season', 'show'])), []),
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
        max_rating: v.optional(v.string()),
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
  getAccountProfileItemsItemIdNext: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['parent', 'ancestors'])),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(NextPlaybackItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatings: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatingsList: t.procedure
    .input(
      v.object({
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
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        order_by: v.optional(v.picklist(['date-added', 'date-modified']), 'date-added'),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
  getAccountProfileRatingsItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(UserRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileRatingsItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        rating: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(UserRatingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatched: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .output(v.record(v.string(), WatchedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileWatched: t.procedure
    .input(
      v.partial(
        v.object({
          item_ids: v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('itemId to delete')),
            ),
            v.minLength(1),
          ),
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatchedList: t.procedure
    .input(
      v.object({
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
        completed: v.optional(v.boolean()),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        order_by: v.optional(v.picklist(['date-added', 'date-modified']), 'date-added'),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
  getAccountProfileWatchedItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(WatchedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileWatchedItemId: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        position: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(WatchedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProfiles: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The unique name of the profile.'),
        ),
        pinEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
          ),
        ),
        purchaseEnabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the profile can make purchases with the account payment options.'),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments a profile should be placed under'),
          ),
        ),
      }),
    )
    .output(ProfileDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfilesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(ProfileSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfilesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountProfilesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        heroAutoplay: v.optional(
          v.pipe(v.boolean(), v.description('Sets the Hero row clip auto playback enabled')),
        ),
        heroWithAudio: v.optional(
          v.pipe(v.boolean(), v.description('Sets the Hero row clip auto playback audio enabled')),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The unique name of the profile.'),
          ),
        ),
        pinEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
            ),
          ),
        ),
        purchaseEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the profile can make purchases with the account payment options.',
            ),
          ),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments a profile should be placed under'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRequestEmailVerification: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
