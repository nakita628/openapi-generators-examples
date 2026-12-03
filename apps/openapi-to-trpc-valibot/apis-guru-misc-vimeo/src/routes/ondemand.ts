import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OnDemandGenreSchema,
  OnDemandPageSchema,
  OnDemandPromotionCodeSchema,
  OnDemandPromotionSchema,
  OnDemandRegionSchema,
  OnDemandSeasonSchema,
  OnDemandVideoSchema,
  PictureSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const ondemandRouter = t.router({
  getOndemandGenres: t.procedure.output(v.array(OnDemandGenreSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOndemandGenresGenreId: t.procedure
    .input(v.object({ genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }))
    .output(OnDemandGenreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPages: t.procedure
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['country', 'my_region'])),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'name', 'publish.time', 'videos'])),
      }),
    )
    .output(v.array(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPagesOndemandId: t.procedure
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandId: t.procedure
    .input(v.object({ ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })) }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandId: t.procedure
    .input(v.object({ ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("The custom string to use in this On Demand page's Vimeo URL."),
            v.metadata({ examples: ['darbyforever'] }),
          ),
        ),
        preorder: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('If set to true, you will enable pre-orders on the On Demand page.'),
                v.metadata({ examples: ['true'] }),
              ),
              publish_time: v.pipe(
                v.string(),
                v.description(
                  'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                ),
                v.metadata({ examples: ['2017-05-16T15:05:43+00:00'] }),
              ),
            }),
          ),
        ),
        publish: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether to publish the On Demand page.'),
                v.metadata({ examples: ['true'] }),
              ),
            }),
          ),
        ),
        publish_when_ready: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
      }),
    )
    .output(OnDemandPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(v.object({ ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      v.object({
        background_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      v.object({
        background_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      v.object({
        background_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to make this background the active background.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenres: t.procedure
    .input(v.object({ ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })) }))
    .output(v.array(OnDemandGenreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(OnDemandGenreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(OnDemandGenreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdLikes: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['extra', 'main', 'trailer'])),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPictures: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPictures: t.procedure
    .input(v.object({ ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        poster_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        poster_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to make this picture the active picture.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        filter: v.picklist(['batch', 'default', 'single', 'vip']),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(OnDemandPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        access_type: v.optional(
          v.pipe(
            v.picklist(['default', 'vip']),
            v.description(
              'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
            ),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('The promotion code. This field is ignored for batch promotions.'),
            v.metadata({ examples: ['sxsw2018'] }),
          ),
        ),
        discount_type: v.optional(
          v.pipe(
            v.picklist(['free', 'percent']),
            v.description(
              'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
            ),
          ),
        ),
        download: v.pipe(
          v.boolean(),
          v.description(
            'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
          ),
          v.metadata({ examples: ['true'] }),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
            ),
            v.metadata({ examples: ['1526089920'] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of a batch promotion. This field is ignored for single promotions.',
            ),
            v.metadata({ examples: ['sxsw'] }),
          ),
        ),
        percent_off: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        product_type: v.optional(
          v.pipe(
            v.picklist(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe']),
            v.description(
              'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
            ),
            v.metadata({ examples: ['1526089920'] }),
          ),
        ),
        stream_period: v.pipe(
          v.picklist([
            '1_week',
            '1_year',
            '24_hour',
            '30_day',
            '3_month',
            '48_hour',
            '6_month',
            '72_hour',
          ]),
          v.description(
            'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          ),
        ),
        total: v.pipe(
          v.number(),
          v.description(
            'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
          ),
          v.metadata({ examples: [9] }),
        ),
        type: v.pipe(
          v.picklist(['batch', 'single']),
          v.description(
            'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
          ),
        ),
      }),
    )
    .output(OnDemandPromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        promotion_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
      }),
    )
    .output(OnDemandPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        promotion_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionIdCodes: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        promotion_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(OnDemandPromotionCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegions: t.procedure
    .input(v.object({ ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })) }))
    .output(v.array(OnDemandRegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegions: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        countries: v.pipe(v.array(v.string()), v.description('An array of country codes.')),
      }),
    )
    .output(OnDemandRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegions: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        countries: v.optional(
          v.pipe(v.array(v.string()), v.description('An array of country codes.')),
        ),
      }),
    )
    .output(v.array(OnDemandRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(OnDemandRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .output(OnDemandRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasons: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('viewable')),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.picklist(['date', 'manual'])),
      }),
    )
    .output(v.array(OnDemandSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        season_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
      }),
    )
    .output(OnDemandSeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonIdVideos: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        season_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        filter: v.optional(v.literal('viewable')),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(
          v.picklist(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideos: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(
          v.picklist([
            'all',
            'buy',
            'expiring_soon',
            'extra',
            'main',
            'main.viewable',
            'rent',
            'trailer',
            'unwatched',
            'viewable',
            'watched',
          ]),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(
          v.picklist([
            'date',
            'default',
            'episode',
            'manual',
            'name',
            'purchase_time',
            'release_date',
          ]),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        buy: v.optional(
          v.partial(
            v.object({
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in AUD.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CAD.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CHF.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in DKK.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in EUR.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in GBP.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in JPY.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in KRW.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in NOK.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in PLN.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in SEK.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price of this video in USD. *Required if `buy.active` is true.',
                    ),
                    v.metadata({ examples: [1.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.number(),
            v.description('The position of this video in the On Demand collection.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        release_year: v.optional(
          v.pipe(
            v.number(),
            v.description('The video release year.'),
            v.metadata({ examples: [2018] }),
          ),
        ),
        rent: v.optional(
          v.partial(
            v.object({
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in AUD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CAD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CHF.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in DKK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in EUR.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in GBP.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in JPY.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in KRW.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in NOK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in PLN.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in SEK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The rental price of this video in USD. *Required if `rent.active` is true.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        type: v.pipe(
          v.picklist(['extra', 'main', 'trailer']),
          v.description('The type of video that you are adding to the On Demand page.'),
        ),
      }),
    )
    .output(OnDemandVideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      v.object({
        ondemand_id: v.pipe(v.number(), v.metadata({ examples: [61326] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandRegions: t.procedure.output(v.array(OnDemandRegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOndemandRegionsCountry: t.procedure
    .input(v.object({ country: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }))
    .output(OnDemandRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
