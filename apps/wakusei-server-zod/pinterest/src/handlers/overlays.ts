import { os } from '@orpc/server'
import * as z from 'zod'
import { OverlayCreateSchema, OverlayImagesRequestUpdateSchema, OverlaySchema } from '../components'

export const getOverlays = os
  .route({
    method: 'GET',
    path: '/overlays',
    tags: ['overlays'],
    summary: 'Get overlays',
    description:
      'Get a list of overlays. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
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
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(OverlaySchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOverlays = os
  .route({
    method: 'POST',
    path: '/overlays',
    tags: ['overlays'],
    summary: 'Create overlay',
    description:
      "Create a new overlay. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods. To use an overlay in an ad account's ad groups, create it with the ad account owner's access token.",
    successDescription: 'The request has succeeded.',
  })
  .input(OverlayCreateSchema)
  .output(OverlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOverlaysId = os
  .route({
    method: 'GET',
    path: '/overlays/{id}',
    tags: ['overlays'],
    summary: 'Get overlay',
    description:
      'Get an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(OverlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOverlaysId = os
  .route({
    method: 'DELETE',
    path: '/overlays/{id}',
    tags: ['overlays'],
    summary: 'Delete overlay',
    description:
      'Delete an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(OverlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOverlaysId = os
  .route({
    method: 'PATCH',
    path: '/overlays/{id}',
    tags: ['overlays'],
    summary: 'Update overlay',
    description:
      'Update an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z.string().regex(/^\d+$/),
      end_time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
          examples: [1620086400],
        })
        .exactOptional(),
      images_input: OverlayImagesRequestUpdateSchema.meta({
        description:
          'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
        examples: [
          {
            source_type: 'image_url',
            items: [
              { ratio: 'ONE_TO_ONE', url: 'https://example.com/overlays/summer-sale-1x1.png' },
              { ratio: 'TWO_TO_THREE', url: 'https://example.com/overlays/summer-sale-2x3.png' },
            ],
          },
        ],
      }).exactOptional(),
      name: z
        .string()
        .max(100)
        .meta({
          description: 'Name of the overlay. Max length 100 characters.',
          examples: ['Summer Sale 2026'],
        })
        .exactOptional(),
      start_time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
          examples: [1620000000],
        })
        .exactOptional(),
      user_overlay_id: z
        .string()
        .max(50)
        .meta({
          description:
            'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
          examples: ['summer-sale-01'],
        })
        .exactOptional(),
    }),
  )
  .output(OverlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
