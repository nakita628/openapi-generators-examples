import { os } from '@orpc/server'
import * as v from 'valibot'
import { FeatureCollectionTagSchema, StaticOverlayFeatureSchema } from '../components'

export const getStyleStyleId = os
  .route({
    method: 'GET',
    path: '/style/{style_id}',
    tags: ['crate::srv'],
    successDescription: 'MapLibre Style Spec JSON document',
  })
  .input(v.object({ style_id: v.string() }))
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
    v.object({
      style_id: v.string(),
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      format: v.pipe(
        v.picklist(['png', 'jpg', 'webp']),
        v.description('Image format requested in the URL.'),
      ),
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
    v.object({
      style_id: v.string(),
      camera: v.string(),
      size: v.string(),
      format: v.pipe(
        v.picklist(['png', 'jpg', 'webp']),
        v.description('Image format requested in the URL.'),
      ),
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
    v.object({
      style_id: v.string(),
      camera: v.string(),
      size: v.string(),
      format: v.pipe(
        v.picklist(['png', 'jpg', 'webp']),
        v.description('Image format requested in the URL.'),
      ),
      features: v.pipe(
        v.array(StaticOverlayFeatureSchema),
        v.description('Features to overlay on the rendered base map, in draw order.'),
      ),
      type: FeatureCollectionTagSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
