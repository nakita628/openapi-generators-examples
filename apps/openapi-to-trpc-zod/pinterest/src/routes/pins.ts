import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AiDisclosuresSchema,
  AiDisclosuresUpdateSchema,
  CarouselSlotSchema,
  CreativeTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  PinAnalyticsResponseSchema,
  PinFilterSchema,
  PinMediaSourceSchema,
  PinSchema,
  PinTypeSchema,
  PinterestLibIntegerFormatTypeSchema,
  ProductTagItemSchema,
  ProductTagsResponseSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
} from '../components'

const t = initTRPC.create()

export const pinsRouter = t.router({
  getPins: t.procedure
    .input(
      z.object({
        pin_filter: PinFilterSchema.exactOptional(),
        pin_metrics: z.boolean().default(false).exactOptional(),
        include_protected_pins: z.boolean().default(false).exactOptional(),
        pin_type: PinTypeSchema.exactOptional(),
        creative_types: z.array(CreativeTypeSchema).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        domain: z.string().exactOptional(),
        domains: z.array(z.string()).min(1).max(100).exactOptional(),
        include_product_tag_obj: z.boolean().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPins: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ai_disclosures: AiDisclosuresSchema.meta({
          description: 'AI disclosure declarations the creator has made about this Pin.',
        }).exactOptional(),
        alt_text: z.string().max(500).nullable().exactOptional(),
        board_id: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'The board to which this Pin belongs.' })
          .exactOptional(),
        board_section_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({ description: 'The board section to which this Pin belongs.' })
          .exactOptional(),
        description: z.string().max(800).nullable().exactOptional(),
        dominant_color: z
          .string()
          .nullable()
          .meta({ description: 'Dominant pin color. Hex number, e.g. `#6E7874`.' })
          .exactOptional(),
        is_removable: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
          })
          .exactOptional(),
        link: z.string().max(2048).nullable().exactOptional(),
        media_source: PinMediaSourceSchema.exactOptional(),
        parent_pin_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({
            description:
              'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
          })
          .exactOptional(),
        sponsor_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({
            description:
              'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
          })
          .exactOptional(),
        title: z.string().max(100).nullable().exactOptional(),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsAnalytics: t.procedure
    .input(
      z.object({
        pin_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        metric_types: z.array(MultiPinsAnalyticsMetricTypesItemSchema),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(z.record(z.string(), PinAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinId: t.procedure
    .input(
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PinSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePinsPinId: t.procedure
    .input(
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPinsPinId: t.procedure
    .input(
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ai_disclosures: AiDisclosuresUpdateSchema.meta({
          description: 'AI disclosure declarations the creator has made about this Pin.',
        }).exactOptional(),
        alt_text: z.string().max(500).nullable().exactOptional(),
        board_id: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'The board to which this Pin belongs.' })
          .exactOptional(),
        board_section_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({ description: 'The board section to which this Pin belongs.' })
          .exactOptional(),
        carousel_slots: z
          .array(CarouselSlotSchema)
          .meta({ description: 'Carousel Pin slots data.' })
          .exactOptional(),
        description: z.string().max(800).nullable().exactOptional(),
        link: z.string().max(2048).nullable().exactOptional(),
        title: z.string().max(100).nullable().exactOptional(),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdAnalytics: t.procedure
    .input(
      z.object({
        pin_id: z.string(),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        metric_types: z.array(QuerypinanalyticsmetrictypesItemsSchema),
        split_field: z.enum(['NO_SPLIT', 'APP_TYPE']).default('NO_SPLIT').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(PinAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdProductTags: t.procedure
    .input(
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(ProductTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTags: t.procedure
    .input(
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        product_tags: z
          .array(ProductTagItemSchema)
          .min(1)
          .max(24)
          .meta({ description: 'List of product tags to add. Maximum 24 items allowed.' }),
      }),
    )
    .output(ProductTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTagsBulkDelete: t.procedure
    .input(
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        product_tags: z
          .array(ProductTagItemSchema)
          .min(1)
          .max(24)
          .meta({ description: 'List of product tags to delete.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdSave: t.procedure
    .input(
      z.object({
        pin_id: z.string(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        board_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({ description: 'Unique identifier of the board to which the pin will be saved.' })
          .exactOptional(),
        board_section_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({
            description: 'Unique identifier of the board section to which the pin will be saved.',
          })
          .exactOptional(),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
