import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(OverlaySchema).array() }))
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
  .input(type({ id: type('string').and(/^\d+$/) }))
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
  .input(type({ id: type('string').and(/^\d+$/) }))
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
    type({
      id: type('string').and(/^\d+$/),
      'end_time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
        ),
      'images_input?': OverlayImagesRequestUpdateSchema.describe(
        'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the overlay. Max length 100 characters.'),
      'start_time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
        ),
      'user_overlay_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
        ),
    }),
  )
  .output(OverlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
