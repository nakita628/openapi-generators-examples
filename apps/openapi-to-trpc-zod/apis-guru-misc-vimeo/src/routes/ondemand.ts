import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getOndemandGenres: t.procedure.output(z.array(OnDemandGenreSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOndemandGenresGenreId: t.procedure
    .input(z.object({ genre_id: z.string().meta({ examples: ['animation'] }) }))
    .output(OnDemandGenreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPages: t.procedure
    .input(
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['country', 'my_region']).exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'name', 'publish.time', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPagesOndemandId: t.procedure
    .input(
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandId: t.procedure
    .input(z.object({ ondemand_id: z.number().meta({ examples: [61326] }) }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandId: t.procedure
    .input(z.object({ ondemand_id: z.number().meta({ examples: [61326] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        link: z
          .string()
          .meta({
            description: "The custom string to use in this On Demand page's Vimeo URL.",
            examples: ['darbyforever'],
          })
          .exactOptional(),
        preorder: z
          .object({
            active: z
              .boolean()
              .meta({
                description: 'If set to true, you will enable pre-orders on the On Demand page.',
                examples: ['true'],
              })
              .exactOptional(),
            publish_time: z
              .string()
              .meta({
                description:
                  'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                examples: ['2017-05-16T15:05:43+00:00'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        publish: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Whether to publish the On Demand page.', examples: ['true'] })
              .exactOptional(),
          })
          .exactOptional(),
        publish_when_ready: z
          .boolean()
          .meta({
            description:
              'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
    )
    .output(OnDemandPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(z.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(z.object({ ondemand_id: z.number().meta({ examples: [61326] }) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      z.object({
        background_id: z.number().meta({ examples: [12345] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      z.object({
        background_id: z.number().meta({ examples: [12345] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      z.object({
        background_id: z.number().meta({ examples: [12345] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
        active: z
          .boolean()
          .meta({
            description: 'Whether to make this background the active background.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenres: t.procedure
    .input(z.object({ ondemand_id: z.number().meta({ examples: [61326] }) }))
    .output(z.array(OnDemandGenreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(OnDemandGenreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(OnDemandGenreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdLikes: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['extra', 'main', 'trailer']).exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPictures: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(z.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPictures: t.procedure
    .input(z.object({ ondemand_id: z.number().meta({ examples: [61326] }) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        poster_id: z.number().meta({ examples: [12345] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        poster_id: z.number().meta({ examples: [12345] }),
        active: z
          .boolean()
          .meta({
            description: 'Whether to make this picture the active picture.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        filter: z.enum(['batch', 'default', 'single', 'vip']),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(OnDemandPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        access_type: z
          .enum(['default', 'vip'])
          .meta({
            description:
              'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description: 'The promotion code. This field is ignored for batch promotions.',
            examples: ['sxsw2018'],
          })
          .exactOptional(),
        discount_type: z
          .enum(['free', 'percent'])
          .meta({
            description:
              'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
          })
          .exactOptional(),
        download: z
          .boolean()
          .meta({
            description:
              'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
            examples: ['true'],
          }),
        end_time: z
          .string()
          .meta({
            description:
              "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
            examples: ['1526089920'],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'The description of a batch promotion. This field is ignored for single promotions.',
            examples: ['sxsw'],
          })
          .exactOptional(),
        percent_off: z
          .number()
          .meta({
            description:
              'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
            examples: [50],
          })
          .exactOptional(),
        product_type: z
          .enum(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe'])
          .meta({
            description:
              'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
          })
          .exactOptional(),
        start_time: z
          .string()
          .meta({
            description:
              "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
            examples: ['1526089920'],
          })
          .exactOptional(),
        stream_period: z
          .enum([
            '1_week',
            '1_year',
            '24_hour',
            '30_day',
            '3_month',
            '48_hour',
            '6_month',
            '72_hour',
          ])
          .meta({
            description:
              'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          }),
        total: z
          .number()
          .meta({
            description:
              'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
            examples: [9],
          }),
        type: z
          .enum(['batch', 'single'])
          .meta({
            description:
              'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
          }),
      }),
    )
    .output(OnDemandPromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        promotion_id: z.number().meta({ examples: [12345] }),
      }),
    )
    .output(OnDemandPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        promotion_id: z.number().meta({ examples: [12345] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionIdCodes: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        promotion_id: z.number().meta({ examples: [12345] }),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(OnDemandPromotionCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegions: t.procedure
    .input(z.object({ ondemand_id: z.number().meta({ examples: [61326] }) }))
    .output(z.array(OnDemandRegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegions: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        countries: z.array(z.string()).meta({ description: 'An array of country codes.' }),
      }),
    )
    .output(OnDemandRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegions: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        countries: z
          .array(z.string())
          .meta({ description: 'An array of country codes.' })
          .exactOptional(),
      }),
    )
    .output(z.array(OnDemandRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      z.object({
        country: z.string().meta({ examples: ['US'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(OnDemandRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      z.object({
        country: z.string().meta({ examples: ['US'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .output(OnDemandRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      z.object({
        country: z.string().meta({ examples: ['US'] }),
        ondemand_id: z.number().meta({ examples: [61326] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasons: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('viewable').exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['date', 'manual']).exactOptional(),
      }),
    )
    .output(z.array(OnDemandSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        season_id: z.number().meta({ examples: [12345] }),
      }),
    )
    .output(OnDemandSeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonIdVideos: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        season_id: z.number().meta({ examples: [12345] }),
        filter: z.literal('viewable').exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideos: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z
          .enum([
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
          ])
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['date', 'default', 'episode', 'manual', 'name', 'purchase_time', 'release_date'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        video_id: z.number().meta({ examples: [12345] }),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        video_id: z.number().meta({ examples: [12345] }),
        buy: z
          .object({
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in AUD.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CAD.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CHF.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in DKK.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in EUR.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in GBP.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in JPY.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in KRW.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in NOK.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in PLN.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in SEK.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The purchase price of this video in USD. *Required if `buy.active` is true.',
                    examples: [1.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        position: z
          .number()
          .meta({
            description: 'The position of this video in the On Demand collection.',
            examples: [10],
          })
          .exactOptional(),
        release_year: z
          .number()
          .meta({ description: 'The video release year.', examples: [2018] })
          .exactOptional(),
        rent: z
          .object({
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({ description: 'The rental price of this video in AUD.', examples: [0.99] })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({ description: 'The rental price of this video in CAD.', examples: [0.99] })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({ description: 'The rental price of this video in CHF.', examples: [0.99] })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({ description: 'The rental price of this video in DKK.', examples: [0.99] })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({ description: 'The rental price of this video in EUR.', examples: [0.99] })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({ description: 'The rental price of this video in GBP.', examples: [0.99] })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({ description: 'The rental price of this video in JPY.', examples: [0.99] })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({ description: 'The rental price of this video in KRW.', examples: [0.99] })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({ description: 'The rental price of this video in NOK.', examples: [0.99] })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({ description: 'The rental price of this video in PLN.', examples: [0.99] })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({ description: 'The rental price of this video in SEK.', examples: [0.99] })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The rental price of this video in USD. *Required if `rent.active` is true.',
                    examples: [0.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .enum(['extra', 'main', 'trailer'])
          .meta({ description: 'The type of video that you are adding to the On Demand page.' }),
      }),
    )
    .output(OnDemandVideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      z.object({
        ondemand_id: z.number().meta({ examples: [61326] }),
        video_id: z.number().meta({ examples: [12345] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandRegions: t.procedure.output(z.array(OnDemandRegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOndemandRegionsCountry: t.procedure
    .input(z.object({ country: z.string().meta({ examples: ['US'] }) }))
    .output(OnDemandRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
