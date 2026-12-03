import { os } from '@orpc/server'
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

export const getPins = os
  .route({
    method: 'GET',
    path: '/pins',
    tags: ['pins'],
    summary: 'List Pins',
    description:
      '    Get a list of the Pins owned by the "operation user_account".\n    - By default, the "operation user_account" is the token user_account.\n    - All Pins owned by the "operation user_account" are included, regardless of who owns the board they are on.\n\n    Optional: Business Access: Specify an `ad_account_id` to use the owner of that ad_account as the "operation user_account".\n\n    Disclaimer: There are known performance issues when filtering by field `creative_type` and including protected pins.\n    If your request is timing out in this scenario, we encourage you to use [GET List Pins on Board](/docs/api/v5/#operation/boards/list_pins).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      pin_filter: PinFilterSchema.exactOptional(),
      pin_metrics: z.stringbool().default(false).exactOptional(),
      include_protected_pins: z.stringbool().default(false).exactOptional(),
      pin_type: PinTypeSchema.exactOptional(),
      creative_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CreativeTypeSchema),
        )
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      domain: z.string().exactOptional(),
      domains: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(100),
        )
        .exactOptional(),
      include_product_tag_obj: z.stringbool().exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPins = os
  .route({
    method: 'POST',
    path: '/pins',
    tags: ['pins'],
    summary: 'Create Pin',
    description:
      ' Create a Pin on a board or board section owned by the "operation user_account".\n\n Note: If the current "operation user_account" (defined by the access token) has access to another user\'s Ad Accounts via Pinterest Business Access, you can modify your request to make use of the current operation_user_account\'s permissions to those Ad Accounts by including the ad_account_id in the path parameters for the request (e.g. .../?ad_account_id=12345&...).\n\n- This function is intended solely for publishing new content created by the user. If you are interested in saving content created by others to your Pinterest boards, sometimes called \'curated content\', please use our [Save button](/docs/web-features/add-ons-overview/) instead. For more tips on creating fresh content for Pinterest, review our [Content App Solutions Guide](/docs/api-features/content-overview/).\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-image-pins)** about image Pin creation.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPinsAnalytics = os
  .route({
    method: 'GET',
    path: '/pins/analytics',
    tags: ['pins'],
    summary: 'Get multiple Pin analytics',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics for multiple pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n- The maximum number of pins supported in a single request is 100.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      pin_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
      ),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
      metric_types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MultiPinsAnalyticsMetricTypesItemSchema),
        ),
      ),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(z.record(z.string(), PinAnalyticsResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPinsPinId = os
  .route({
    method: 'GET',
    path: '/pins/{pin_id}',
    tags: ['pins'],
    summary: 'Get Pin',
    description:
      '  Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      pin_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      pin_metrics: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(PinSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePinsPinId = os
  .route({
    method: 'DELETE',
    path: '/pins/{pin_id}',
    tags: ['pins'],
    summary: 'Delete Pin',
    description:
      '  Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      pin_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(PinSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPinsPinId = os
  .route({
    method: 'PATCH',
    path: '/pins/{pin_id}',
    tags: ['pins'],
    summary: 'Update Pin',
    description:
      'Update a pin owned by the "operating user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPinsPinIdAnalytics = os
  .route({
    method: 'GET',
    path: '/pins/{pin_id}/analytics',
    tags: ['pins'],
    summary: 'Get Pin analytics',
    description:
      'Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      pin_id: z.string(),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
      metric_types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QuerypinanalyticsmetrictypesItemsSchema),
        ),
      ),
      split_field: z.enum(['NO_SPLIT', 'APP_TYPE']).default('NO_SPLIT').exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(PinAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPinsPinIdProductTags = os
  .route({
    method: 'GET',
    path: '/pins/{pin_id}/product_tags',
    tags: ['product_tags'],
    summary: 'Get product tags for pin',
    description:
      'Retrieve all product tags for a pin.\n- Returns an empty array if the pin has no product tags.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      pin_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(ProductTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPinsPinIdProductTags = os
  .route({
    method: 'POST',
    path: '/pins/{pin_id}/product_tags',
    tags: ['product_tags'],
    summary: 'Add product tags to pin',
    description:
      'Add product tags to a pin. Product tags allow you to tag product pins onto a hero pin.\n- Maximum 24 product tags can be added in a single request.\n- Duplicate pin_ids in the request will result in an error.\n- If any product tag fails eligibility check, the entire request fails (all-or-nothing).\n- If a product tag is already tagged on the pin, it is treated as a no-op success.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPinsPinIdProductTagsBulkDelete = os
  .route({
    method: 'POST',
    path: '/pins/{pin_id}/product_tags/bulk-delete',
    tags: ['product_tags'],
    summary: 'Delete product tags from pin',
    description:
      'Delete product tags from a pin.\n- If a product tag is not found on the pin, it is treated as a no-op success.',
    successStatus: 204,
    successDescription: 'Resource deleted successfully.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPinsPinIdSave = os
  .route({
    method: 'POST',
    path: '/pins/{pin_id}/save',
    tags: ['pins'],
    summary: 'Save Pin',
    description:
      'Save a Pin on a board or board section owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n- Any Pin type can be saved: image Pin, video Pin, Idea Pin, product Pin, etc.\n- Any public Pin can be saved given a pin ID.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
