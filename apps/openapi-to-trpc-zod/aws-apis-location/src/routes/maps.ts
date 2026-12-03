import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateMapResponseSchema,
  DeleteMapResponseSchema,
  DescribeMapResponseSchema,
  GetMapGlyphsResponseSchema,
  GetMapSpritesResponseSchema,
  GetMapStyleDescriptorResponseSchema,
  GetMapTileResponseSchema,
  ListMapsResponseSchema,
  MapStyleSchema,
  TagValueSchema,
  UpdateMapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mapsRouter = t.router({
  postMapsV0Maps: t.procedure
    .input(
      z.object({
        Configuration: z
          .object({
            Style: z
              .intersection(
                MapStyleSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the map tile style selected from an available provider.',
          }),
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'An optional description for the map resource.' })
          .exactOptional(),
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
          }),
        PricingPlan: z
          .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
          .meta({
            description:
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateMapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsV0MapsMapName: t.procedure
    .input(
      z.object({
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(DescribeMapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMapsV0MapsMapName: t.procedure
    .input(
      z.object({
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(DeleteMapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMapsV0MapsMapName: t.procedure
    .input(
      z.object({
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'Updates the description for the map resource.' })
          .exactOptional(),
        PricingPlan: z
          .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
          .meta({
            description:
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange: t.procedure
    .input(
      z.object({
        FontStack: z.string(),
        FontUnicodeRange: z.string().regex(/^[0-9]+-[0-9]+\.pbf$/),
        key: z.string().min(0).max(1000).exactOptional(),
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(GetMapGlyphsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsV0MapsMapNameSpritesFileName: t.procedure
    .input(
      z.object({
        FileName: z.string().regex(/^sprites(@2x)?\.(png|json)$/),
        key: z.string().min(0).max(1000).exactOptional(),
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(GetMapSpritesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsV0MapsMapNameStyleDescriptor: t.procedure
    .input(
      z.object({
        key: z.string().min(0).max(1000).exactOptional(),
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(GetMapStyleDescriptorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsV0MapsMapNameTilesZXY: t.procedure
    .input(
      z.object({
        key: z.string().min(0).max(1000).exactOptional(),
        MapName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        X: z.string().regex(/\d+/),
        Y: z.string().regex(/\d+/),
        Z: z.string().regex(/\d+/),
      }),
    )
    .output(GetMapTileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMapsV0ListMaps: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListMapsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
