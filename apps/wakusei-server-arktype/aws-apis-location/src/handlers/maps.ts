import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postMapsV0Maps = os
  .route({
    method: 'POST',
    path: '/maps/v0/maps',
    description:
      '<p>Creates a map resource in your Amazon Web Services account, which provides map tiles of different styles sourced from global location data providers.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      Configuration: type({
        'Style?': type(MapStyleSchema).and(
          type('unknown').describe(
            '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
          ),
        ),
      }).describe('Specifies the map tile style selected from an available provider.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('An optional description for the map resource.'),
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
        ),
      'PricingPlan?': type(
        "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
      ).describe(
        'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      ),
    }),
  )
  .output(CreateMapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapsV0MapsMapName = os
  .route({
    method: 'GET',
    path: '/maps/v0/maps/{MapName}',
    description: 'Retrieves the map resource details.',
    successDescription: 'Success',
  })
  .input(
    type({
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DescribeMapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMapsV0MapsMapName = os
  .route({
    method: 'DELETE',
    path: '/maps/v0/maps/{MapName}',
    description:
      '<p>Deletes a map resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently. If the map is being used in an application, the map may not render.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DeleteMapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMapsV0MapsMapName = os
  .route({
    method: 'PATCH',
    path: '/maps/v0/maps/{MapName}',
    description: 'Updates the specified properties of a given map resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Updates the description for the map resource.'),
      'PricingPlan?': type(
        "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
      ).describe(
        'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      ),
    }),
  )
  .output(UpdateMapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange = os
  .route({
    method: 'GET',
    path: '/maps/v0/maps/{MapName}/glyphs/{FontStack}/{FontUnicodeRange}',
    description: 'Retrieves glyphs used to display labels on a map.',
    successDescription: 'Success',
  })
  .input(
    type({
      FontStack: type('string'),
      FontUnicodeRange: type('string').and(/^[0-9]+-[0-9]+\.pbf$/),
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'key?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(GetMapGlyphsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapsV0MapsMapNameSpritesFileName = os
  .route({
    method: 'GET',
    path: '/maps/v0/maps/{MapName}/sprites/{FileName}',
    description:
      'Retrieves the sprite sheet corresponding to a map resource. The sprite sheet is a PNG image paired with a JSON document describing the offsets of individual icons that will be displayed on a rendered map.',
    successDescription: 'Success',
  })
  .input(
    type({
      FileName: type('string').and(/^sprites(@2x)?\.(png|json)$/),
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'key?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(GetMapSpritesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapsV0MapsMapNameStyleDescriptor = os
  .route({
    method: 'GET',
    path: '/maps/v0/maps/{MapName}/style-descriptor',
    description:
      '<p>Retrieves the map style descriptor from a map resource. </p> <p>The style descriptor contains speciﬁcations on how features render on a map. For example, what data to display, what order to display the data in, and the style for the data. Style descriptors follow the Mapbox Style Specification.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'key?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(GetMapStyleDescriptorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapsV0MapsMapNameTilesZXY = os
  .route({
    method: 'GET',
    path: '/maps/v0/maps/{MapName}/tiles/{Z}/{X}/{Y}',
    description:
      "<p>Retrieves a vector data tile from the map resource. Map tiles are used by clients to render a map. they're addressed using a grid arrangement with an X coordinate, Y coordinate, and Z (zoom) level. </p> <p>The origin (0, 0) is the top left of the map. Increasing the zoom level by 1 doubles both the X and Y dimensions, so a tile containing data for the entire world at (0/0/0) will be split into 4 tiles at zoom 1 (1/0/0, 1/0/1, 1/1/0, 1/1/1).</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      MapName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      X: type('string').and(/\d+/),
      Y: type('string').and(/\d+/),
      Z: type('string').and(/\d+/),
      'key?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(GetMapTileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMapsV0ListMaps = os
  .route({
    method: 'POST',
    path: '/maps/v0/list-maps',
    description: 'Lists map resources in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListMapsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
