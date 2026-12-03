import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExtensionSchema,
  MotionSearchStartResponseSchema,
  MotionSearchStatusResponseSchema,
} from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['App'],
    summary: 'Is Healthy',
    description: '**Access:** Public — no authentication required.',
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraName = os
  .route({
    method: 'GET',
    path: '/{camera_name}',
    tags: ['Media'],
    summary: 'Mjpeg Feed',
    description:
      "**Access:** Authenticated user with access to the referenced camera.\n\nAn MJPEG stream of the camera's latest processed frame, intended for debugging only. Every frame of every open stream is color converted, annotated, resized, and JPEG encoded in Frigate's main process, which adds load to the system and can slow down Frigate's processing. It is strictly not recommended to view this stream continuously, such as on a dashboard. For live viewing, use a go2rtc restream instead. The frame rate and resolution can be raised with the fps and height parameters, for example ?fps=10&height=1080, at the cost of additional load.",
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      fps: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '360',
          ),
          v.metadata({ default: 360 }),
        ),
      ),
      bbox: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      zones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      motion: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      regions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNamePtzInfo = os
  .route({
    method: 'GET',
    path: '/{camera_name}/ptz/info',
    tags: ['Media'],
    summary: 'Camera Ptz Info',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameLatestExtension = os
  .route({
    method: 'GET',
    path: '/{camera_name}/latest.{extension}',
    tags: ['Media'],
    summary: 'Latest Frame',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the latest frame from the specified camera in the requested format (jpg, png, webp). Falls back to preview frames if the camera is offline.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      extension: ExtensionSchema,
      bbox: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      zones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      motion: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      paths: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      regions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            '70',
          ),
          v.metadata({ default: 70 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      store: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameRecordingsFrameTimeSnapshotFormat = os
  .route({
    method: 'GET',
    path: '/{camera_name}/recordings/{frame_time}/snapshot.{format}',
    tags: ['Media'],
    summary: 'Get Snapshot From Recording',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      frame_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      format: v.picklist(['png', 'jpg']),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCameraNamePlusFrameTime = os
  .route({
    method: 'POST',
    path: '/{camera_name}/plus/{frame_time}',
    tags: ['Media'],
    summary: 'Submit Recording Snapshot To Plus',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ camera_name: v.string(), frame_time: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameStartStartTsEndEndTsClipMp4 = os
  .route({
    method: 'GET',
    path: '/{camera_name}/start/{start_ts}/end/{end_ts}/clip.mp4',
    tags: ['Media'],
    summary: 'Recording Clip',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nFor iOS devices, use the master.m3u8 HLS link instead of clip.mp4. Safari does not reliably process progressive mp4 files.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameGridJpg = os
  .route({
    method: 'GET',
    path: '/{camera_name}/grid.jpg',
    tags: ['Media'],
    summary: 'Grid Snapshot',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      color: v.optional(v.optional(v.string(), 'green')),
      font_scale: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0.5',
          ),
          v.metadata({ default: 0.5 }),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCameraNameRegionGrid = os
  .route({
    method: 'DELETE',
    path: '/{camera_name}/region_grid',
    tags: ['Media'],
    summary: 'Clear Region Grid',
    description: '**Access:** Admin role required.\n\nClear the region grid for a camera.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ camera_name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameStartStartTsEndEndTsPreviewGif = os
  .route({
    method: 'GET',
    path: '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.gif',
    tags: ['Media'],
    summary: 'Preview Gif',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      max_cache_age: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2592000',
          ),
          v.description('Max cache age in seconds. Default 30 days in seconds.'),
          v.metadata({ default: 2592000 }),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameStartStartTsEndEndTsPreviewMp4 = os
  .route({
    method: 'GET',
    path: '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.mp4',
    tags: ['Media'],
    summary: 'Preview Mp4',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      max_cache_age: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '604800',
          ),
          v.description('Max cache age in seconds. Default 7 days in seconds.'),
          v.metadata({ default: 604800 }),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameLabelThumbnailJpg = os
  .route({
    method: 'GET',
    path: '/{camera_name}/{label}/thumbnail.jpg',
    tags: ['Media'],
    summary: 'Label Thumbnail',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      label: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameLabelBestJpg = os
  .route({
    method: 'GET',
    path: '/{camera_name}/{label}/best.jpg',
    tags: ['Media'],
    summary: 'Label Thumbnail',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      label: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameLabelClipMp4 = os
  .route({
    method: 'GET',
    path: '/{camera_name}/{label}/clip.mp4',
    tags: ['Media'],
    summary: 'Label Clip',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      label: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameLabelSnapshotJpg = os
  .route({
    method: 'GET',
    path: '/{camera_name}/{label}/snapshot.jpg',
    tags: ['Media'],
    summary: 'Label Snapshot',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the snapshot image from the latest event for the given camera and label combo',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      label: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCameraNameSearchMotion = os
  .route({
    method: 'POST',
    path: '/{camera_name}/search/motion',
    tags: ['Motion Search'],
    summary: 'Start motion search job',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an asynchronous search for significant motion changes within\n    a user-defined Region of Interest (ROI) over a specified time range. Returns a job_id\n    that can be used to poll for results.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_time: v.pipe(v.number(), v.description('Start timestamp for the search range')),
      end_time: v.pipe(v.number(), v.description('End timestamp for the search range')),
      polygon_points: v.pipe(
        v.array(v.array(v.number())),
        v.description('List of [x, y] normalized coordinates (0-1) defining the ROI polygon'),
      ),
      threshold: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 30),
          v.description('Pixel difference threshold (1-255)'),
        ),
      ),
      min_area: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0.1), v.maxValue(100)), 5),
          v.description('Minimum change area as a percentage of the ROI'),
        ),
      ),
      parallel: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enable parallel scanning across segments'),
        ),
      ),
      max_results: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
          v.description('Maximum number of search results to return'),
        ),
      ),
    }),
  )
  .output(MotionSearchStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameSearchMotionJobId = os
  .route({
    method: 'GET',
    path: '/{camera_name}/search/motion/{job_id}',
    tags: ['Motion Search'],
    summary: 'Get motion search job status',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the status and results (if complete) of a motion search job.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      job_id: v.string(),
    }),
  )
  .output(MotionSearchStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCameraNameSearchMotionJobIdCancel = os
  .route({
    method: 'POST',
    path: '/{camera_name}/search/motion/{job_id}/cancel',
    tags: ['Motion Search'],
    summary: 'Cancel motion search job',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nCancels an active motion search job if it is still processing.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      job_id: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameRecordingsSummary = os
  .route({
    method: 'GET',
    path: '/{camera_name}/recordings/summary',
    tags: ['Recordings'],
    summary: 'Recordings Summary',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns hourly summary for recordings of given camera',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameRecordingsCoverage = os
  .route({
    method: 'GET',
    path: '/{camera_name}/recordings/coverage',
    tags: ['Recordings'],
    summary: 'Recordings Coverage',
    description:
      "**Access:** Authenticated user with access to the referenced camera.\n\nReturns merged recording coverage spans plus codec compatibility.\n\ncodecs_compatible is false only when more than one known video codec\nappears across the range's rows, the case where the merged vod route\ndegrades to a single-stream manifest.",
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      timelines: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCameraNameRecordings = os
  .route({
    method: 'GET',
    path: '/{camera_name}/recordings',
    tags: ['Recordings'],
    summary: 'Recordings',
    description:
      "**Access:** Authenticated user with access to the referenced camera.\n\nReturn specific camera recordings between the given 'after'/'end' times. If not provided the last hour will be used",
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
