import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssetBulkDeleteDtoSchema,
  AssetBulkUpdateDtoSchema,
  AssetBulkUploadCheckDtoSchema,
  AssetBulkUploadCheckResponseDtoSchema,
  AssetCopyDtoSchema,
  AssetEditActionItemDtoSchema,
  AssetEditsResponseDtoSchema,
  AssetJobsDtoSchema,
  AssetMediaResponseDtoSchema,
  AssetMediaSizeSchema,
  AssetMetadataBulkDeleteDtoSchema,
  AssetMetadataBulkResponseDtoSchema,
  AssetMetadataBulkUpsertDtoSchema,
  AssetMetadataResponseDtoSchema,
  AssetMetadataUpsertItemDtoSchema,
  AssetOcrResponseDtoSchema,
  AssetResponseDtoSchema,
  AssetStatsResponseDtoSchema,
  AssetVisibilitySchema,
} from '../components'

export const postAssets = os
  .route({
    method: 'POST',
    path: '/assets',
    tags: ['Assets'],
    summary: 'Upload asset',
    description: 'Uploads a new asset to the server.',
    successDescription: 'Asset is a duplicate',
  })
  .input(type({ 'key?': type('string'), 'slug?': type('string') }))
  .output(AssetMediaResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssets = os
  .route({
    method: 'PUT',
    path: '/assets',
    tags: ['Assets'],
    summary: 'Update assets',
    description: 'Updates multiple assets at the same time.',
    successStatus: 204,
  })
  .input(AssetBulkUpdateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssets = os
  .route({
    method: 'DELETE',
    path: '/assets',
    tags: ['Assets'],
    summary: 'Delete assets',
    description: 'Deletes multiple assets at the same time.',
    successStatus: 204,
  })
  .input(AssetBulkDeleteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsBulkUploadCheck = os
  .route({
    method: 'POST',
    path: '/assets/bulk-upload-check',
    tags: ['Assets'],
    summary: 'Check bulk upload',
    description:
      'Determine which assets have already been uploaded to the server based on their SHA1 checksums.',
  })
  .input(AssetBulkUploadCheckDtoSchema)
  .output(AssetBulkUploadCheckResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssetsCopy = os
  .route({
    method: 'PUT',
    path: '/assets/copy',
    tags: ['Assets'],
    summary: 'Copy asset',
    description: 'Copy asset information like albums, tags, etc. from one asset to another.',
    successStatus: 204,
  })
  .input(AssetCopyDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsJobs = os
  .route({
    method: 'POST',
    path: '/assets/jobs',
    tags: ['Assets'],
    summary: 'Run an asset job',
    description: 'Run a specific job on a set of assets.',
    successStatus: 204,
  })
  .input(AssetJobsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssetsMetadata = os
  .route({
    method: 'PUT',
    path: '/assets/metadata',
    tags: ['Assets'],
    summary: 'Upsert asset metadata',
    description: 'Upsert metadata key-value pairs for multiple assets.',
  })
  .input(AssetMetadataBulkUpsertDtoSchema)
  .output(type(AssetMetadataBulkResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsMetadata = os
  .route({
    method: 'DELETE',
    path: '/assets/metadata',
    tags: ['Assets'],
    summary: 'Delete asset metadata',
    description: 'Delete metadata key-value pairs for multiple assets.',
    successStatus: 204,
  })
  .input(AssetMetadataBulkDeleteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsStatistics = os
  .route({
    method: 'GET',
    path: '/assets/statistics',
    tags: ['Assets'],
    summary: 'Get asset statistics',
    description: 'Retrieve various statistics about the assets owned by the authenticated user.',
  })
  .input(
    type({
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'visibility?': AssetVisibilitySchema,
    }),
  )
  .output(AssetStatsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/assets/{id}',
    tags: ['Assets'],
    summary: 'Retrieve an asset',
    description: 'Retrieve detailed information about a specific asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .output(AssetResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssetsId = os
  .route({
    method: 'PUT',
    path: '/assets/{id}',
    tags: ['Assets'],
    summary: 'Update an asset',
    description: 'Update information of a specific asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'dateTimeOriginal?': type('string').describe('Original date and time'),
      'description?': type('string | null').describe('Asset description'),
      'isFavorite?': type('boolean').describe('Mark as favorite'),
      'latitude?': type('number >= -90 & number <= 90').describe('Latitude coordinate'),
      'livePhotoVideoId?': type(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      )
        .or('null')
        .describe('Live photo video ID'),
      'longitude?': type('number >= -180 & number <= 180').describe('Longitude coordinate'),
      'rating?': type('number.integer >= -1 & number.integer <= 5 | null').describe(
        'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
      ),
      'visibility?': AssetVisibilitySchema,
    }),
  )
  .output(AssetResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdEdits = os
  .route({
    method: 'GET',
    path: '/assets/{id}/edits',
    tags: ['Assets'],
    summary: 'Retrieve edits for an existing asset',
    description:
      'Retrieve a series of edit actions (crop, rotate, mirror) associated with the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(AssetEditsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssetsIdEdits = os
  .route({
    method: 'PUT',
    path: '/assets/{id}/edits',
    tags: ['Assets'],
    summary: 'Apply edits to an existing asset',
    description: 'Apply a series of edit actions (crop, rotate, mirror) to the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      edits: type(type(AssetEditActionItemDtoSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of edit actions to apply (crop, rotate, or mirror)'),
    }),
  )
  .output(AssetEditsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsIdEdits = os
  .route({
    method: 'DELETE',
    path: '/assets/{id}/edits',
    tags: ['Assets'],
    summary: 'Remove edits from an existing asset',
    description:
      'Removes all edit actions (crop, rotate, mirror) associated with the specified asset.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdMetadata = os
  .route({
    method: 'GET',
    path: '/assets/{id}/metadata',
    tags: ['Assets'],
    summary: 'Get asset metadata',
    description: 'Retrieve all metadata key-value pairs associated with the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(AssetMetadataResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssetsIdMetadata = os
  .route({
    method: 'PUT',
    path: '/assets/{id}/metadata',
    tags: ['Assets'],
    summary: 'Update asset metadata',
    description: 'Update or add metadata key-value pairs for the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      items: type(AssetMetadataUpsertItemDtoSchema).array().describe('Metadata items to upsert'),
    }),
  )
  .output(type(AssetMetadataResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdMetadataKey = os
  .route({
    method: 'GET',
    path: '/assets/{id}/metadata/{key}',
    tags: ['Assets'],
    summary: 'Retrieve asset metadata by key',
    description:
      'Retrieve the value of a specific metadata key associated with the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      key: type('string'),
    }),
  )
  .output(AssetMetadataResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsIdMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/assets/{id}/metadata/{key}',
    tags: ['Assets'],
    summary: 'Delete asset metadata by key',
    description: 'Delete a specific metadata key-value pair associated with the specified asset.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      key: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdOcr = os
  .route({
    method: 'GET',
    path: '/assets/{id}/ocr',
    tags: ['Assets'],
    summary: 'Retrieve asset OCR data',
    description:
      'Retrieve all OCR (Optical Character Recognition) data associated with the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(AssetOcrResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdOriginal = os
  .route({
    method: 'GET',
    path: '/assets/{id}/original',
    tags: ['Assets'],
    summary: 'Download original asset',
    description: 'Downloads the original file of the specified asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'edited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdThumbnail = os
  .route({
    method: 'GET',
    path: '/assets/{id}/thumbnail',
    tags: ['Assets'],
    summary: 'View asset thumbnail',
    description:
      'Retrieve the thumbnail image for the specified asset. Viewing the fullsize thumbnail might redirect to downloadAsset, which requires a different permission.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'edited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': type('string'),
      'size?': AssetMediaSizeSchema,
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdVideoPlayback = os
  .route({
    method: 'GET',
    path: '/assets/{id}/video/playback',
    tags: ['Assets'],
    summary: 'Play asset video',
    description:
      'Streams the video file for the specified asset. This endpoint also supports byte range requests.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdVideoStreamMainM3u8 = os
  .route({
    method: 'GET',
    path: '/assets/{id}/video/stream/main.m3u8',
    tags: ['Assets'],
    summary: 'Get HLS main playlist',
    description: 'Returns an HLS main playlist with all available variants for the asset.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsIdVideoStreamSessionId = os
  .route({
    method: 'DELETE',
    path: '/assets/{id}/video/stream/{sessionId}',
    tags: ['Assets'],
    summary: 'End HLS streaming session',
    description: 'Releases server resources for the streaming session.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      sessionId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8 = os
  .route({
    method: 'GET',
    path: '/assets/{id}/video/stream/{sessionId}/{variantIndex}/playlist.m3u8',
    tags: ['Assets'],
    summary: 'Get HLS media playlist',
    description: 'Returns an HLS media playlist for one variant of the streaming session.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      sessionId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      variantIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsIdVideoStreamSessionIdVariantIndexFilename = os
  .route({
    method: 'GET',
    path: '/assets/{id}/video/stream/{sessionId}/{variantIndex}/{filename}',
    tags: ['Assets'],
    summary: 'Get HLS segment or init file',
    description: 'Streams an HLS init segment (init.mp4) or media segment (seg_N.m4s).',
  })
  .input(
    type({
      filename: type('string').and(/^(init\.mp4|seg_\d+\.m4s)$/),
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      sessionId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      variantIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      'key?': type('string'),
      'slug?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
