import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getOndemandGenres: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandGenreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandGenreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['country', 'my_region'])),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'name', 'publish.time', 'videos']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPagesOndemandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The custom string to use in this On Demand page's Vimeo URL.",
              jsonSchemaExamples: ['darbyforever'],
            }),
          ),
          preorder: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If set to true, you will enable pre-orders on the On Demand page.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              publish_time: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                  jsonSchemaExamples: ['2017-05-16T15:05:43+00:00'],
                }),
              ),
            }),
          ),
          publish: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to publish the On Demand page.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }),
          ),
          publish_when_ready: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this background the active background.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandGenreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandGenreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandGenreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['extra', 'main', 'trailer'])),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          poster_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          poster_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this picture the active picture.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          filter: Schema.Literals(['batch', 'default', 'single', 'vip']),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPromotionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          access_type: Schema.optionalKey(
            Schema.Literals(['default', 'vip']).annotate({
              description:
                'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The promotion code. This field is ignored for batch promotions.',
              jsonSchemaExamples: ['sxsw2018'],
            }),
          ),
          discount_type: Schema.optionalKey(
            Schema.Literals(['free', 'percent']).annotate({
              description:
                'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
            }),
          ),
          download: Schema.Boolean.annotate({
            description:
              'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
            jsonSchemaExamples: ['true'],
          }),
          end_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
              jsonSchemaExamples: ['1526089920'],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of a batch promotion. This field is ignored for single promotions.',
              jsonSchemaExamples: ['sxsw'],
            }),
          ),
          percent_off: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
              jsonSchemaExamples: [50],
            }),
          ),
          product_type: Schema.optionalKey(
            Schema.Literals([
              'any',
              'buy',
              'buy_episode',
              'rent',
              'rent_episode',
              'subscribe',
            ]).annotate({
              description:
                'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
              jsonSchemaExamples: ['1526089920'],
            }),
          ),
          stream_period: Schema.Literals([
            '1_week',
            '1_year',
            '24_hour',
            '30_day',
            '3_month',
            '48_hour',
            '6_month',
            '72_hour',
          ]).annotate({
            description:
              'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          }),
          total: Schema.Number.annotate({
            description:
              'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
            jsonSchemaExamples: [9],
          }),
          type: Schema.Literals(['batch', 'single']).annotate({
            description:
              'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPromotionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          promotion_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPromotionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          promotion_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionIdCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          promotion_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPromotionCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          countries: Schema.Array(Schema.String).annotate({
            description: 'An array of country codes.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          countries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'An array of country codes.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandRegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('viewable')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['date', 'manual'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          season_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          season_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          filter: Schema.optionalKey(Schema.Literal('viewable')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(
            Schema.Literals(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(
            Schema.Literals([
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
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          buy: Schema.optionalKey(
            Schema.Struct({
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in AUD.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CAD.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CHF.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in DKK.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in EUR.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in GBP.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in JPY.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in KRW.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in NOK.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in PLN.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in SEK.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The purchase price of this video in USD. *Required if `buy.active` is true.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          position: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The position of this video in the On Demand collection.',
              jsonSchemaExamples: [10],
            }),
          ),
          release_year: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The video release year.',
              jsonSchemaExamples: [2018],
            }),
          ),
          rent: Schema.optionalKey(
            Schema.Struct({
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in AUD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CAD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CHF.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in DKK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in EUR.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in GBP.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in JPY.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in KRW.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in NOK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in PLN.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in SEK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The rental price of this video in USD. *Required if `rent.active` is true.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          type: Schema.Literals(['extra', 'main', 'trailer']).annotate({
            description: 'The type of video that you are adding to the On Demand page.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandVideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.Number.annotate({ jsonSchemaExamples: [61326] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandRegions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandRegionsCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandRegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
