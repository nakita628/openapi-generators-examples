import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'pin_filter?': PinFilterSchema,
      'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_protected_pins?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pin_type?': PinTypeSchema,
      'creative_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CreativeTypeSchema).array(),
      ),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'domain?': type('string'),
      'domains?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 100')),
      ),
      'include_product_tag_obj?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(PinSchema).array() }))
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
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ai_disclosures?': AiDisclosuresSchema.describe(
        'AI disclosure declarations the creator has made about this Pin.',
      ),
      'alt_text?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      'board_id?': type('string').and(/^\d+$/).describe('The board to which this Pin belongs.'),
      'board_section_id?': type(type('string').and(/^\d+$/))
        .or('null')
        .describe('The board section to which this Pin belongs.'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
        ),
      ).or('null'),
      'dominant_color?': type('string | null').describe(
        'Dominant pin color. Hex number, e.g. `#6E7874`.',
      ),
      'is_removable?': type('boolean | null').describe(
        'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
      ),
      'link?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      ).or('null'),
      'media_source?': PinMediaSourceSchema,
      'parent_pin_id?': type(type('string').and(/^\d+$/))
        .or('null')
        .describe(
          'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
        ),
      'sponsor_id?': type(type('string').and(/^\d+$/))
        .or('null')
        .describe(
          'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
        ),
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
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
    type({
      pin_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
      metric_types: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MultiPinsAnalyticsMetricTypesItemSchema).array(),
        ),
      ),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(type({ '[string]': PinAnalyticsResponseSchema }))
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
    type({
      pin_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      pin_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    type({
      pin_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ai_disclosures?': AiDisclosuresUpdateSchema.describe(
        'AI disclosure declarations the creator has made about this Pin.',
      ),
      'alt_text?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      'board_id?': type('string').and(/^\d+$/).describe('The board to which this Pin belongs.'),
      'board_section_id?': type(type('string').and(/^\d+$/))
        .or('null')
        .describe('The board section to which this Pin belongs.'),
      'carousel_slots?': type(CarouselSlotSchema).array().describe('Carousel Pin slots data.'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
        ),
      ).or('null'),
      'link?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      ).or('null'),
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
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
    type({
      pin_id: type('string'),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
      metric_types: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QuerypinanalyticsmetrictypesItemsSchema).array(),
        ),
      ),
      'split_field?': type("'NO_SPLIT' | 'APP_TYPE'"),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    type({
      pin_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    type({
      pin_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      product_tags: type(type(ProductTagItemSchema).array())
        .and(type('1 <= unknown[] <= 24'))
        .describe('List of product tags to add. Maximum 24 items allowed.'),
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
    type({
      pin_id: type('string').and(/^\d+$/),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      product_tags: type(type(ProductTagItemSchema).array())
        .and(type('1 <= unknown[] <= 24'))
        .describe('List of product tags to delete.'),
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
    type({
      pin_id: type('string'),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'board_id?': type(type('string').and(/^\d+$/))
        .or('null')
        .describe('Unique identifier of the board to which the pin will be saved.'),
      'board_section_id?': type(type('string').and(/^\d+$/))
        .or('null')
        .describe('Unique identifier of the board section to which the pin will be saved.'),
    }),
  )
  .output(PinSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
