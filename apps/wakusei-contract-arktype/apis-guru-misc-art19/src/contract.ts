import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getClassificationInclusions: oc
    .route({
      method: 'GET',
      path: '/classification_inclusions',
      tags: ['ClassificationInclusion'],
      summary: 'Get ClassificationInclusion records',
      description:
        'Classification Inclusions connect classifications with entities like series, episodes, or campaigns, amongst others.\n\nIn order to retrieve a set of classification inclusions, at least one of the following filter parameters must\nbe provided. Failing to do so renders a `400 Bad Request` response.\n\n- `ids[]`\n- `classified_id` and `classified_type`\n- `classified_id` and `classification_type`\n- `classification_id` and `classified_type`\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'classification_id?': type('string.uuid'),
        'classification_type?': type(
          "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
        ),
        'classified_id?': type('string.uuid'),
        'classified_type?': type("'Series' | 'Season' | 'Episode'"),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'classification_value' | 'created_at' | 'position'").array(),
          ),
        ),
      }),
    ),
  getClassificationInclusionsId: oc
    .route({
      method: 'GET',
      path: '/classification_inclusions/{id}',
      tags: ['ClassificationInclusion'],
      summary: 'Get a specific classification inclusion',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getClassifications: oc
    .route({
      method: 'GET',
      path: '/classifications',
      tags: ['Classification'],
      summary: 'Get a list of classifications',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'type?': type("'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'"),
        'q?': type('string'),
        'is_country?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'created_at' | 'updated_at' | 'value'").array(),
          ),
        ),
      }),
    ),
  getClassificationsId: oc
    .route({
      method: 'GET',
      path: '/classifications/{id}',
      tags: ['Classification'],
      summary: 'Get a specific classification',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getCredits: oc
    .route({
      method: 'GET',
      path: '/credits',
      tags: ['Credit'],
      summary: 'Get a list of credits',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'creditable_id?': type('string.uuid'),
        'creditable_type?': type("'Series' | 'Season' | 'Episode'"),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'created_at' | 'position' | 'updated_at'").array(),
          ),
        ),
      }),
    ),
  getCreditsId: oc
    .route({
      method: 'GET',
      path: '/credits/{id}',
      tags: ['Credit'],
      summary: 'Get a specific credit',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getEpisodes: oc
    .route({
      method: 'GET',
      path: '/episodes',
      tags: ['Episode'],
      summary: 'Get a list of episodes',
      description:
        'One initial filter must be provided (`ids`, `series_id`, or `season_id`), otherwise a `400 Bad Request` response\nwill be returned. Additional filters are allowed.\n\nThis API will only return episodes that your credential has permission to access, which may not be exclusive to\nyour account, depending on the filter(s) being used. Be careful to filter the results as needed.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'included_in_inventory_calendar?': type('string.uuid'),
        'month?': type('string'),
        'published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': type('string'),
        'released_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'released_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'rss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'season_id?': type('string.uuid'),
        'series_id?': type('string.uuid'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'created_at' | 'earliest_released_at' | 'released_at' | 'released_or_created_at' | 'sort_title' | 'title' | 'updated_at'",
            ).array(),
          ),
        ),
        'year?': type('string'),
      }),
    ),
  getEpisodesId: oc
    .route({
      method: 'GET',
      path: '/episodes/{id}',
      tags: ['Episode'],
      summary: 'Get a specific episode',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getEpisodesIdNextSibling: oc
    .route({
      method: 'GET',
      path: '/episodes/{id}/next_sibling',
      tags: ['Episode'],
      summary: 'Get the episode released right after the specified one',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string.uuid'),
        'rss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getEpisodesIdPreviousSibling: oc
    .route({
      method: 'GET',
      path: '/episodes/{id}/previous_sibling',
      tags: ['Episode'],
      summary: 'Get the episode released right before the specified one',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string.uuid'),
        'rss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getImages: oc
    .route({
      method: 'GET',
      path: '/images',
      tags: ['Image'],
      summary: 'Get a list of images',
      description:
        'An image represents a piece of artwork attached to some entity like a series, season, or episode,\nand is _owned_ by an entity called the `bucket`.\nAn image is also a container for several `MediaAssets` representing the physical files for various\nstyles used.\n\n## Media Asset Styles for Images\n\nMost media assets use square images. You may upload and use a square image, or upload an image of any\nshape and crop it to a square by specifying the cropping area. This area – identified by a coordinate\n`x, y` and a `width` & `height` – is the portion of the image used for all cover art. If an image has\ncropping defined, the cropped version of the image will be used in any `regular` or `square` style of media\nasset. If the original file is rectangular and does not have cropping, then the system will use a squared\nversion of the original file with the smaller of width or height as the square size.\n\nThe original image as uploaded into the system is always retained unmodified and available through\nthe style `original`. All media asset styles except `stripped-original` consist of the cropped image.\n\nAn image has media assets with the following styles:\n\n- `original`: This is the original file provided. May not be available, depending on permissions\n  and file type.\n- `stripped-original`: The original file with all metadata (EXIF, XMP, PNG metadata, etc.) removed.\n  This should be used for any application needing the original, uncropped, image.\n- `regular`: If the image has cropping defined, this is the cropped image.\n  If not, this is a square version of the original.\n- `thumb`: A square thumbnail of the image with a size of `100x100` pixels.\n- `square-400`: A square version of the image with a size of `400x400` pixels.\n- `square-640`: A square version of the image with a size of `640x640` pixels.\n- `square-888`: A square version of the image with a size of `888x888` pixels.\n- `square-3000`: A square version of the image with a size of `3000x3000` pixels.\n  This variant is only created if the cropped width & height are each at least 3000.\n- `itunes`: A square version of the image with a size of `1400x1400` pixels.\n\n### Preferred image used in feeds\n\nFor the main series image used in feeds, it is ideal to use the `square-3000` version.\nIf that is not available, the `itunes` version should be used instead.\n\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
      }),
    ),
  getImagesId: oc
    .route({
      method: 'GET',
      path: '/images/{id}',
      tags: ['Image'],
      summary: 'Get a specific image',
      description:
        'An image represents a piece of artwork attached to some entity like a series, season, or episode,\nand is _owned_ by an entity called the `bucket`.\nAn image is also a container for several `MediaAssets` representing the physical files for various\nstyles used.\n\n## Media Asset Styles for Images\n\nMost media assets use square images. You may upload and use a square image, or upload an image of any\nshape and crop it to a square by specifying the cropping area. This area – identified by a coordinate\n`x, y` and a `width` & `height` – is the portion of the image used for all cover art. If an image has\ncropping defined, the cropped version of the image will be used in any `regular` or `square` style of media\nasset. If the original file is rectangular and does not have cropping, then the system will use a squared\nversion of the original file with the smaller of width or height as the square size.\n\nThe original image as uploaded into the system is always retained unmodified and available through\nthe style `original`. All media asset styles except `stripped-original` consist of the cropped image.\n\nAn image has media assets with the following styles:\n\n- `original`: This is the original file provided. May not be available, depending on permissions\n  and file type.\n- `stripped-original`: The original file with all metadata (EXIF, XMP, PNG metadata, etc.) removed.\n  This should be used for any application needing the original, uncropped, image.\n- `regular`: If the image has cropping defined, this is the cropped image.\n  If not, this is a square version of the original.\n- `thumb`: A square thumbnail of the image with a size of `100x100` pixels.\n- `square-400`: A square version of the image with a size of `400x400` pixels.\n- `square-640`: A square version of the image with a size of `640x640` pixels.\n- `square-888`: A square version of the image with a size of `888x888` pixels.\n- `square-3000`: A square version of the image with a size of `3000x3000` pixels.\n  This variant is only created if the cropped width & height are each at least 3000.\n- `itunes`: A square version of the image with a size of `1400x1400` pixels.\n\n### Preferred image used in feeds\n\nFor the main series image used in feeds, it is ideal to use the `square-3000` version.\nIf that is not available, the `itunes` version should be used instead.\n\n',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getMediaAssets: oc
    .route({
      method: 'GET',
      path: '/media_assets',
      tags: ['MediaAsset'],
      summary: 'Get a list of media assets',
      description:
        'A media asset is part of a collection of assets or files representing an image or a piece of audio content\nlike an episode or an ad. Images, for example, have differently sized versions for better rendering performance,\nand a piece of audio content usually comes in different encoding formats.\n\nThe `style` attribute of a media asset describes the role an asset plays in the context of the collection.\nThe collection is what an asset is attached to (`attachment_id|type`).\n\n## Styles for Images\n\nMost media assets use square images. You may upload and use a square image, or upload an image of any\nshape and crop it to a square by specifying the cropping area. This area – identified by a coordinate\n`x, y` and a `width` & `height` – is the portion of the image used for all cover art. If an image has\ncropping defined, the cropped version of the image will be used in any `regular` or `square` style of media\nasset. If the original file is rectangular and does not have cropping, then the system will use a squared\nversion of the original file with the smaller of width or height as the square size.\n\nThe original image as uploaded into the system is always retained unmodified and available through\nthe style `original`. All media asset styles except `stripped-original` consist of the cropped image.\n\nAn image has media assets with the following styles:\n\n- `original`: This is the original file provided. May not be available, depending on permissions\n  and file type.\n- `stripped-original`: The original file with all metadata (EXIF, XMP, PNG metadata, etc.) removed.\n  This should be used for any application needing the original, uncropped, image.\n- `regular`: If the image has cropping defined, this is the cropped image.\n  If not, this is a square version of the original.\n- `thumb`: A square thumbnail of the image with a size of `100x100` pixels.\n- `square-400`: A square version of the image with a size of `400x400` pixels.\n- `square-640`: A square version of the image with a size of `640x640` pixels.\n- `square-888`: A square version of the image with a size of `888x888` pixels.\n- `square-3000`: A square version of the image with a size of `3000x3000` pixels.\n  This variant is only created if the cropped width & height are each at least 3000.\n- `itunes`: A square version of the image with a size of `1400x1400` pixels.\n\n### Preferred image used in feeds\n\nFor the main series image used in feeds, it is ideal to use the `square-3000` version.\nIf that is not available, the `itunes` version should be used instead.\n\n\n## Styles for Audio\n\n- `medium`: A medium-quality version of the audio asset in various formats.\n- `original`: This is the original file provided. May not be available, depending on permissions\n  and file type.\n- `waveform_data`: The generated BBC Audiowaveform data in JSON or binary format.\n\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
      }),
    ),
  getMediaAssetsId: oc
    .route({
      method: 'GET',
      path: '/media_assets/{id}',
      tags: ['MediaAsset'],
      summary: 'Get a specific media asset',
      description:
        'A media asset is part of a collection of assets or files representing an image or a piece of audio content\nlike an episode or an ad. Images, for example, have differently sized versions for better rendering performance,\nand a piece of audio content usually comes in different encoding formats.\n\nThe `style` attribute of a media asset describes the role an asset plays in the context of the collection.\nThe collection is what an asset is attached to (`attachment_id|type`).\n\n## Styles for Images\n\nMost media assets use square images. You may upload and use a square image, or upload an image of any\nshape and crop it to a square by specifying the cropping area. This area – identified by a coordinate\n`x, y` and a `width` & `height` – is the portion of the image used for all cover art. If an image has\ncropping defined, the cropped version of the image will be used in any `regular` or `square` style of media\nasset. If the original file is rectangular and does not have cropping, then the system will use a squared\nversion of the original file with the smaller of width or height as the square size.\n\nThe original image as uploaded into the system is always retained unmodified and available through\nthe style `original`. All media asset styles except `stripped-original` consist of the cropped image.\n\nAn image has media assets with the following styles:\n\n- `original`: This is the original file provided. May not be available, depending on permissions\n  and file type.\n- `stripped-original`: The original file with all metadata (EXIF, XMP, PNG metadata, etc.) removed.\n  This should be used for any application needing the original, uncropped, image.\n- `regular`: If the image has cropping defined, this is the cropped image.\n  If not, this is a square version of the original.\n- `thumb`: A square thumbnail of the image with a size of `100x100` pixels.\n- `square-400`: A square version of the image with a size of `400x400` pixels.\n- `square-640`: A square version of the image with a size of `640x640` pixels.\n- `square-888`: A square version of the image with a size of `888x888` pixels.\n- `square-3000`: A square version of the image with a size of `3000x3000` pixels.\n  This variant is only created if the cropped width & height are each at least 3000.\n- `itunes`: A square version of the image with a size of `1400x1400` pixels.\n\n### Preferred image used in feeds\n\nFor the main series image used in feeds, it is ideal to use the `square-3000` version.\nIf that is not available, the `itunes` version should be used instead.\n\n\n## Styles for Audio\n\n- `medium`: A medium-quality version of the audio asset in various formats.\n- `original`: This is the original file provided. May not be available, depending on permissions\n  and file type.\n- `waveform_data`: The generated BBC Audiowaveform data in JSON or binary format.\n\n',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getNetworks: oc
    .route({
      method: 'GET',
      path: '/networks',
      tags: ['Network'],
      summary: 'Get a list of networks',
      description:
        '### Deprecations\n\n- The attribute `cover_image_id` has been replaced with the relationship `cover_image`\n  and will be removed from the response in a future release.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'q?': type('string'),
        'ad_rep_account_id?': type('string.uuid'),
        'ad_deal_status?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'active' | 'inactive' | 'pending_active' | 'pending_inactive'").array(),
          ),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'created_at' | 'name' | 'updated_at'").array(),
          ),
        ),
      }),
    ),
  getNetworksId: oc
    .route({
      method: 'GET',
      path: '/networks/{id}',
      tags: ['Network'],
      summary: 'Get a specific network',
      description:
        '### Deprecations\n\n- The attribute `cover_image_id` has been replaced with the relationship `cover_image`\n  and will be removed from the response in a future release.\n',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getPeople: oc
    .route({
      method: 'GET',
      path: '/people',
      tags: ['Person'],
      summary: 'Get a list of people',
      description:
        'Each series, season, and episode has a Credits section where you may add people and roles.\nThis is an internal tool to recognize contributors. It is not related to ART19 users or account permissions.\nEach Person added will have no additional access or permissions granted as a result of being included in the Credits section.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'created_at' | 'first_name' | 'last_name' | 'updated_at'").array(),
          ),
        ),
      }),
    ),
  getPeopleId: oc
    .route({
      method: 'GET',
      path: '/people/{id}',
      tags: ['Person'],
      summary: 'Get a specific person',
      description:
        'Each series, season, and episode has a Credits section where you may add people and roles.\nThis is an internal tool to recognize contributors. It is not related to ART19 users or account permissions.\nEach Person added will have no additional access or permissions granted as a result of being included in the Credits section.\n',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getSeasons: oc
    .route({
      method: 'GET',
      path: '/seasons',
      tags: ['Season'],
      summary: 'Get a list of seasons',
      description:
        'When retrieving a list of seasons, the result is automatically filtered depending on the\nprivileges the used credential holds. If there are no specific privileges to a series or network,\nonly active seasons for active series are included.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'series_id?': type('string.uuid'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'created_at' | 'sort_title' | 'title' | 'updated_at'").array(),
          ),
        ),
      }),
    ),
  getSeasonsId: oc
    .route({
      method: 'GET',
      path: '/seasons/{id}',
      tags: ['Season'],
      summary: 'Get a specific season',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['Series'],
      summary: 'Get a list of series',
      description:
        'When retrieving a list of series, the result is automatically filtered depending on the\nprivileges the used credential holds. All credentials will have access to active series\nwith a public page enabled (on ART19). Utilizing a filter to limit the result to series\nassociated with your account is recommended.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'ad_rep_account_id?': type('string.uuid'),
        'network_id?': type('string.uuid'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'created_at' | 'episode_released_at' | 'sort_title' | 'title' | 'updated_at'",
            ).array(),
          ),
        ),
      }),
    ),
  getSeriesId: oc
    .route({
      method: 'GET',
      path: '/series/{id}',
      tags: ['Series'],
      summary: 'Get a specific series',
      successDescription: 'Success',
    })
    .input(type({ id: type('string.uuid') })),
}
