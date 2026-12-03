import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        pin_filter: v.optional(PinFilterSchema),
        pin_metrics: v.optional(v.boolean(), false),
        include_protected_pins: v.optional(v.boolean(), false),
        pin_type: v.optional(PinTypeSchema),
        creative_types: v.optional(v.array(CreativeTypeSchema)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        domain: v.optional(v.string()),
        domains: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100))),
        include_product_tag_obj: v.optional(v.boolean()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPins: t.procedure
    .input(
      v.partial(
        v.object({
          ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
          ai_disclosures: v.pipe(
            AiDisclosuresSchema,
            v.description('AI disclosure declarations the creator has made about this Pin.'),
          ),
          alt_text: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          board_id: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('The board to which this Pin belongs.'),
          ),
          board_section_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('The board section to which this Pin belongs.'),
          ),
          description: v.nullable(v.pipe(v.string(), v.maxCodePoints(800))),
          dominant_color: v.pipe(
            v.nullable(v.string()),
            v.description('Dominant pin color. Hex number, e.g. `#6E7874`.'),
          ),
          is_removable: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
            ),
          ),
          link: v.nullable(v.pipe(v.string(), v.maxCodePoints(2048))),
          media_source: PinMediaSourceSchema,
          parent_pin_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description(
              'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
            ),
          ),
          sponsor_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description(
              'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
            ),
          ),
          title: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        }),
      ),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsAnalytics: t.procedure
    .input(
      v.object({
        pin_ids: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        metric_types: v.array(MultiPinsAnalyticsMetricTypesItemSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(v.record(v.string(), PinAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinId: t.procedure
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(v.boolean(), false),
      }),
    )
    .output(PinSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePinsPinId: t.procedure
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPinsPinId: t.procedure
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ai_disclosures: v.optional(
          v.pipe(
            AiDisclosuresUpdateSchema,
            v.description('AI disclosure declarations the creator has made about this Pin.'),
          ),
        ),
        alt_text: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(500)))),
        board_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('The board to which this Pin belongs.'),
          ),
        ),
        board_section_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('The board section to which this Pin belongs.'),
          ),
        ),
        carousel_slots: v.optional(
          v.pipe(v.array(CarouselSlotSchema), v.description('Carousel Pin slots data.')),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(800)))),
        link: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2048)))),
        title: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdAnalytics: t.procedure
    .input(
      v.object({
        pin_id: v.string(),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        metric_types: v.array(QuerypinanalyticsmetrictypesItemsSchema),
        split_field: v.optional(v.picklist(['NO_SPLIT', 'APP_TYPE']), 'NO_SPLIT'),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(PinAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdProductTags: t.procedure
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(ProductTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTags: t.procedure
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        product_tags: v.pipe(
          v.pipe(v.array(ProductTagItemSchema), v.minLength(1), v.maxLength(24)),
          v.description('List of product tags to add. Maximum 24 items allowed.'),
        ),
      }),
    )
    .output(ProductTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTagsBulkDelete: t.procedure
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        product_tags: v.pipe(
          v.pipe(v.array(ProductTagItemSchema), v.minLength(1), v.maxLength(24)),
          v.description('List of product tags to delete.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdSave: t.procedure
    .input(
      v.object({
        pin_id: v.string(),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        board_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('Unique identifier of the board to which the pin will be saved.'),
          ),
        ),
        board_section_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('Unique identifier of the board section to which the pin will be saved.'),
          ),
        ),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
