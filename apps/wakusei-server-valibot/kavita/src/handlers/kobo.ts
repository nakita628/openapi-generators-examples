import { os } from '@orpc/server'
import * as v from 'valibot'

export const getKoboApiKeyV1Initialization = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/initialization',
    tags: ['Kobo'],
    summary:
      'First request when starting the sync flow. Returns all config for the Kobo to make request. We inject some\nredirect to the Kavita instance\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1LibrarySync = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/library/sync',
    tags: ['Kobo'],
    summary:
      'Returns changes since last sync\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1LibraryBookIdMetadata = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/library/{bookId}/metadata',
    tags: ['Kobo'],
    summary:
      'Metadata for the given book. Called when opening information, and sometimes during sync but not always\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1LibraryBookIdState = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/library/{bookId}/state',
    tags: ['Kobo'],
    summary:
      'Gets progress. Called on book open to sync\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKoboApiKeyV1LibraryBookIdState = os
  .route({
    method: 'PUT',
    path: '/Kobo/{apiKey}/v1/library/{bookId}/state',
    tags: ['Kobo'],
    summary:
      'Updates progress. Call on book close and when switching chapters via ToC while connected to the internet.\nOtherwise, during sync\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1LibraryBookIdFileEpub = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/library/{bookId}/file/epub',
    tags: ['Kobo'],
    summary: 'Gets the (k)epub file\n            \nNot intended for use beyond Kobo devices',
  })
  .input(
    v.object({
      bookId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      apiKey: v.string(),
      convert: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpg = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/books/{thumbnailId}/thumbnail/{width}/{height}/{isGreyScale}/image.jpg',
    tags: ['Kobo'],
    summary:
      'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
  })
  .input(
    v.object({
      thumbnailId: v.string(),
      width: v.string(),
      height: v.string(),
      isGreyScale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      apiKey: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpg = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/books/{thumbnailId}/thumbnail/{width}/{height}/{quality}/{isGreyScale}/image.jpg',
    tags: ['Kobo'],
    summary:
      'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
  })
  .input(
    v.object({
      thumbnailId: v.string(),
      width: v.string(),
      height: v.string(),
      quality: v.string(),
      isGreyScale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      apiKey: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKoboApiKeyV1LibraryBookId = os
  .route({
    method: 'POST',
    path: '/Kobo/{apiKey}/v1/library/{bookId}',
    tags: ['Kobo'],
    summary:
      'Called when clicking on a recommendation. Adds the series to the Kobo sync collection if enabled\nOtherwise No-Op\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKoboApiKeyV1LibraryBookId = os
  .route({
    method: 'DELETE',
    path: '/Kobo/{apiKey}/v1/library/{bookId}',
    tags: ['Kobo'],
    summary:
      'Called when a book is deleted from the Kobo. Will no longer be synced to the Kobo. Can be restored in the UI\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1ProductsBookIdReviews = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/products/{bookId}/reviews',
    tags: ['Kobo'],
    summary:
      'Returns reviews for the book. Implemented to reduce upstream bad requests.\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKoboApiKeyV1ProductsBookIdReviews = os
  .route({
    method: 'PUT',
    path: '/Kobo/{apiKey}/v1/products/{bookId}/reviews',
    tags: ['Kobo'],
    summary:
      "Updates review for a book. Doesn't work 100%. Reviews are a bit weird on Kobo, needs more work\n            \nNot intended for use beyond Kobo devices",
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1ProductsBookIdRecommendations = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/products/{bookId}/recommendations',
    tags: ['Kobo'],
    summary:
      "Returns the first books in a series that's recommended to the series the book belongs to\nRequires Kavita+ and Collection Sync\n            \nNot intended for use beyond Kobo devices",
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1ProductsBooksBookId = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/products/books/{bookId}',
    tags: ['Kobo'],
    summary:
      'Book metadata when viewing recommendations\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1ProductsBookIdNextread = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/products/{bookId}/nextread',
    tags: ['Kobo'],
    summary:
      'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1ProductsBooksSeriesBookId = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/products/books/series/{bookId}',
    tags: ['Kobo'],
    summary:
      'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookId: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1ProductsBookIdsPrices = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/products/{bookIds}/prices',
    tags: ['Kobo'],
    summary:
      'Implemented to reduce upstream bad requests. Always returns FREE\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ bookIds: v.string(), apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1UserReviews = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/user/reviews',
    tags: ['Kobo'],
    summary: 'Returns a list of reviews\n            \nNot intended for use beyond Kobo devices',
  })
  .input(
    v.object({
      apiKey: v.string(),
      ProductIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1UserWishlist = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/user/wishlist',
    tags: ['Kobo'],
    summary:
      'Dummy implementation to reduce failure when forward is off. Returns an empty pagination response\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKoboApiKeyV1AnalyticsGettests = os
  .route({
    method: 'GET',
    path: '/Kobo/{apiKey}/v1/analytics/gettests',
    tags: ['Kobo'],
    summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKoboApiKeyV1AnalyticsGettests = os
  .route({
    method: 'POST',
    path: '/Kobo/{apiKey}/v1/analytics/gettests',
    tags: ['Kobo'],
    summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
  })
  .input(v.object({ apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
