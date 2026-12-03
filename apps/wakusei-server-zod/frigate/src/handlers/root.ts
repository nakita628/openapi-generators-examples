import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      fps: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(3)
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(360)
        .exactOptional(),
      bbox: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      timestamp: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      zones: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      mask: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      motion: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      regions: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      extension: ExtensionSchema,
      bbox: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      timestamp: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      zones: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      mask: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      motion: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      paths: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      regions: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(70)
            .nullable(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      store: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      frame_time: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      format: z.enum(['png', 'jpg']),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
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
  .input(z.object({ camera_name: z.string(), frame_time: z.string() }))
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      color: z.string().default('green').exactOptional(),
      font_scale: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0.5)
        .exactOptional(),
    }),
  )
  .output(z.any())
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
  .input(z.object({ camera_name: z.string() }))
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      max_cache_age: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(2592000)
        .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      max_cache_age: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(604800)
        .meta({ description: 'Max cache age in seconds. Default 7 days in seconds.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      label: z.string(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      label: z.string(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      label: z.string(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      label: z.string(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_time: z.number().meta({ description: 'Start timestamp for the search range' }),
      end_time: z.number().meta({ description: 'End timestamp for the search range' }),
      polygon_points: z
        .array(z.array(z.number()))
        .meta({
          description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
        }),
      threshold: z
        .int()
        .min(1)
        .max(255)
        .default(30)
        .meta({ description: 'Pixel difference threshold (1-255)' })
        .exactOptional(),
      min_area: z
        .number()
        .min(0.1)
        .max(100)
        .default(5)
        .meta({ description: 'Minimum change area as a percentage of the ROI' })
        .exactOptional(),
      parallel: z
        .boolean()
        .default(false)
        .meta({ description: 'Enable parallel scanning across segments' })
        .exactOptional(),
      max_results: z
        .int()
        .min(1)
        .max(200)
        .default(25)
        .meta({ description: 'Maximum number of search results to return' })
        .exactOptional(),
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      job_id: z.string(),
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      job_id: z.string(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      timezone: z.string().default('UTC').exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      after: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      before: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      timelines: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      after: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      before: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
