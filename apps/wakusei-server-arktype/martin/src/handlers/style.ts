import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeatureCollectionTagSchema, StaticOverlayFeatureSchema } from '../components'

export const getStyleStyleId = os
  .route({
    method: 'GET',
    path: '/style/{style_id}',
    tags: ['crate::srv'],
    successDescription: 'MapLibre Style Spec JSON document',
  })
  .input(type({ style_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStyleStyleIdZXYFormat = os
  .route({
    method: 'GET',
    path: '/style/{style_id}/{z}/{x}/{y}.{format}',
    tags: ['crate::srv'],
    description:
      'Append `@{n}x` to `{y}` (`/style/{style_id}/{z}/{x}/{y}@2x.png`) to draw the tile at `n` times the pixels.',
    successDescription: 'Server-side rendered style tile (PNG/JPEG/WebP)',
  })
  .input(
    type({
      style_id: type('string'),
      z: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStyleStyleIdStaticCameraSizeFormat = os
  .route({
    method: 'GET',
    path: '/style/{style_id}/static/{camera}/{size}.{format}',
    tags: ['crate::srv'],
    summary: 'Render a static map image at an arbitrary camera into `{size}.{format}`.',
    successDescription: 'Rendered static map image',
  })
  .input(
    type({
      style_id: type('string'),
      camera: type('string'),
      size: type('string'),
      format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStyleStyleIdStaticCameraSizeFormat = os
  .route({
    method: 'POST',
    path: '/style/{style_id}/static/{camera}/{size}.{format}',
    tags: ['crate::srv'],
    summary:
      'Render a static map image with optional vector overlays.\nSee [our documentation](https://maplibre.org/martin/sources-styles/) for\nthe supported overlay body -- a `GeoJSON` `FeatureCollection` with style\nproperties on each feature.',
    description: 'An empty or missing body renders the base map alone.',
    successDescription: 'Rendered static map image',
  })
  .input(
    type({
      style_id: type('string'),
      camera: type('string'),
      size: type('string'),
      format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
      features: type(StaticOverlayFeatureSchema)
        .array()
        .describe('Features to overlay on the rendered base map, in draw order.'),
      type: FeatureCollectionTagSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
