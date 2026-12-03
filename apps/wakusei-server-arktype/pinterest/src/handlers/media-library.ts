import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MediaLibraryAssetCreateEntrySchema,
  MediaLibraryAssetSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetUpdateEntrySchema,
  MediaLibraryAssetsCreateResultSchema,
  MediaLibraryAssetsDeleteResultSchema,
  MediaLibraryAssetsListResponseSchema,
  MediaLibraryAssetsUpdateResultSchema,
  MediaLibrarySortOrderSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const getMediaLibraryBusinessesBusinessIdAssets = os
  .route({
    method: 'GET',
    path: '/media_library/businesses/{business_id}/assets',
    tags: ['media_library'],
    summary: 'Get all assets',
    description:
      'Get media library assets for a business. Assets are reusable image or video\ncreatives at the business level, not Pins. Use this to browse, search, and\nfilter assets from **Media library**.\n\nResults are paginated. The default `page_size` is 25 and the maximum is 250.\nWhen more assets remain, the response includes a `pagination_token`; pass it\nback unchanged to fetch the next page. A request whose filters match nothing\nreturns HTTP 200 with an empty `assets` array, not a 404.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      business_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'asset_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PinterestLibIntegerFormatTypeSchema).array(),
      ),
      'asset_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaLibraryAssetTypeSchema).array(),
      ),
      'has_been_promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'from_date?': PinterestLibISO8601DateFormatSchema,
      'to_date?': PinterestLibISO8601DateFormatSchema,
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_order?': MediaLibrarySortOrderSchema,
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'pagination_token?': type('string'),
    }),
  )
  .output(MediaLibraryAssetsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaLibraryBusinessesBusinessIdAssets = os
  .route({
    method: 'POST',
    path: '/media_library/businesses/{business_id}/assets',
    tags: ['media_library'],
    summary: 'Create asset(s)',
    description:
      'Create one or more media library assets for a business. Assets are reusable\nimage or video creatives at the business level, not Pins. Use them later in\nads without creating a Pin first.\n\nBefore creating a media library asset:\n- [Register the media upload](/docs/api/v5/media-create/).\n- Upload the asset file to the Pinterest Media AWS bucket using the URL and\n  metadata returned to you in the preceding step.\n- [Confirm the upload](/docs/api/v5/media-get/).\n\nGet [detailed steps for uploading assets](/docs/work-with-ads/manage-media-library-assets/).\n\nYou will use the `media_id` returned in the first step to create the media\nlibrary asset in this endpoint.\n\nA request with multiple assets succeeds if at least one asset is created,\neven if the others fail.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      business_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      assets: type(type(MediaLibraryAssetCreateEntrySchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('Assets to create'),
    }),
  )
  .output(MediaLibraryAssetsCreateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaLibraryBusinessesBusinessIdAssets = os
  .route({
    method: 'DELETE',
    path: '/media_library/businesses/{business_id}/assets',
    tags: ['media_library'],
    summary: 'Remove asset(s)',
    description:
      'Delete one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins.\nAt most 100 assets per request. Duplicate IDs in the same request are\ncounted once, and an ID that is already deleted counts as a success.\nAfter a successful delete, GET for that `asset_id` returns 404.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some\nor all of the requested assets were not deleted. Read `status` for the\noverall outcome and `failures` for the reason each asset was not\ndeleted.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      business_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      asset_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
    }),
  )
  .output(MediaLibraryAssetsDeleteResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMediaLibraryBusinessesBusinessIdAssets = os
  .route({
    method: 'PATCH',
    path: '/media_library/businesses/{business_id}/assets',
    tags: ['media_library'],
    summary: 'Edit asset(s)',
    description:
      'Edit one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins. Use\nthis to rename assets and update their tags in **Media library**.\nThis does not replace the image or video file.\n\nThe editable fields are `name` and `tags`. Omitting a field, or sending\nit as `null`, leaves it unchanged. To change tags, send the full\nreplacement list; send an empty list (`[]`) to remove all tags. The name\ncan be changed but not cleared. Each entry must set at least one of\n`name` or `tags`, and at most 100 assets may be edited per request.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some or\nall of the requested assets were not updated. Read `status` for the\noverall outcome and `results` for each asset. Entries in `results` are\nreturned in the same order as the request `assets`. A successful entry\ncarries `asset.asset_id`; on failure the `asset` snapshot is omitted, so\nmatch failures to the request by position.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      business_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      assets: type(type(MediaLibraryAssetUpdateEntrySchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('Assets to update. Each entry is identified by its `asset_id`.'),
    }),
  )
  .output(MediaLibraryAssetsUpdateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaLibraryBusinessesBusinessIdAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/media_library/businesses/{business_id}/assets/{asset_id}',
    tags: ['media_library'],
    summary: 'Get an asset',
    description:
      'Get a single media library asset for a business. Assets are reusable image\nor video creatives at the business level, not Pins. Use this to retrieve\none asset from **Media library**.\n\nThe asset must belong to the owner business in the path. The response is\nan `IMAGE` or `VIDEO` asset.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      business_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      asset_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    }),
  )
  .output(MediaLibraryAssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
