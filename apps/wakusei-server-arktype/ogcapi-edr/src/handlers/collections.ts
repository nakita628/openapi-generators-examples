import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Capabilities'],
    summary: 'List the avialable collections from the service',
    successDescription: 'Metadata about the Environmental data collections shared by this API',
  })
  .input(
    type({
      'bbox?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ).and(type('unknown[] == 4')),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ).and(type('unknown[] == 6')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'datetime?': type('string'),
    }),
  )
  .output(
    type({
      links: type(Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems).array(),
      collections: type(
        Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}',
    tags: ['Collection metadata'],
    summary: 'List query types supported by the collection',
    description:
      'This will provide information about the query types that are supported by the chosen collection Use content negotiation to request HTML or JSON',
    successDescription: 'Metadata about the {collectionId} collection shared by this API',
  })
  .input(type({ collectionId: type('string') }))
  .output(
    type({
      links: type(Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems).array(),
      id: type('string').describe('id of the collection'),
      'title?': type('string').describe('title of the collection'),
      'description?': type('string').describe('description of the collection'),
      'keywords?': type('string[]').describe(
        'List of keywords which help to describe the collection',
      ),
      extent: type({
        'spatial?': type({
          bbox: type(
            type(
              type(type('number[]').and(type('unknown[] == 4')))
                .or(type('number[]').and(type('unknown[] == 6')))
                .describe(
                  'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe(
              'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
            ),
          'values?': type({
            x: type('string[]').describe(
              'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
            ),
            y: type('string[]').describe(
              'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
            ),
          }).describe(
            'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
          ),
          crs: type('string').describe(
            'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
          ),
          'name?': type('string').describe('Name of the vertical coordinate reference system'),
        }).describe('The spatial extent of the information in the collection.'),
        'temporal?': type({
          interval: type(
            type(
              type(type('string | null').array())
                .and(type('unknown[] == 2'))
                .describe(
                  'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('RFC3339 compliant Date and Time'),
          'values?': type(type('string | null').array())
            .and(type('unknown[] >= 1'))
            .describe(
              'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
            ),
          trs: type('string').describe(
            'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
          ),
          'name?': type('string').describe('Name of the temporal coordinate reference system'),
        }).describe('The temporal extent of the information in the collection.'),
        'vertical?': type({
          interval: type(
            type(
              type(type('string | null').array())
                .and(type('unknown[] >= 1'))
                .describe(
                  'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe(
              'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
            ),
          'values?': type(type('string | null').array())
            .and(type('unknown[] >= 1'))
            .describe(
              'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
            ),
          vrs: type('string').describe(
            'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
          ),
          'name?': type('string').describe('Name of the vertical coordinate reference system'),
        }).describe('The vertical extent of the information in the collection.'),
        'custom?': type(
          type({
            id: type('string').describe('The name of the custom dimension.'),
            interval: type(
              type(
                type(type('string | null').array())
                  .and(type('unknown[] >= 1'))
                  .describe('minimum and maximum vakues of the custom interval.'),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe(
                'If multiple intervals are provided, the union of the intervals describes the custom extent.',
              ),
            'values?': type(type('string | null').array())
              .and(type('unknown[] >= 1'))
              .describe(
                'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
              ),
            reference: type('string').describe(
              'URI to a definition or description of the custom dimension',
            ),
          }).describe('custom dimension defintion'),
        )
          .array()
          .describe('The custom extents available in the collection.'),
      }).describe(
        'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
      ),
      data_queries: type({
        'position?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'radius?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'area?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'cube?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'trajectory?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'corridor?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'locations?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'items?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
        'instances?': type({
          'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        }),
      }).describe('Detailed information relevant to individual query types'),
      crs: type('string[]').describe(
        'list of the coordinate reference systems the collection results can support',
      ),
      output_formats: type('string[]').describe('list of formats the results can be presented in'),
      parameter_names: type({ '[string]': 'unknown' }).describe(
        'list of the data parameters available in the collection',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdPosition = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/position',
    tags: ['Collection data queries'],
    summary: 'Query end point for position queries  of collection {collectionId}',
    description: 'Query end point for position queries',
  })
  .input(type({ coords: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdPosition = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/position',
    tags: ['Collection data queries'],
    summary: 'Query end point for position queries  of collection {collectionId}',
    description: 'Query end point for position queries',
  })
  .input(
    type({
      coords: type('string').describe('Well Known Text Point definition'),
      'z?': 'string',
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'crs?': 'string',
      'f?': 'string',
      'limit?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdRadius = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/radius',
    tags: ['Collection data queries'],
    summary: 'Query end point for radius queries  of collection {collectionId}',
    description: 'Query end point for to return values within a defined radius of a point queries',
  })
  .input(
    type({
      coords: type('string'),
      within: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'within-units': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdRadius = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/radius',
    tags: ['Collection data queries'],
    summary: 'Query end point for radius queries  of collection {collectionId}',
    description: 'Query end point for to return values within a defined radius of a point queries',
  })
  .input(
    type({
      coords: type('string').describe('Well Known Text Point definition'),
      within: 'number',
      'within-units': 'string',
      'z?': 'string',
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'crs?': 'string',
      'f?': 'string',
      'limit?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdArea = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/area',
    tags: ['Collection data queries'],
    summary: 'Query end point for area queries  of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the data area defined by the query parameters',
    successDescription:
      'Data ranges required to construct valid queries for the choosen data collection',
  })
  .input(
    type({
      coords: type('string'),
      'z?': type('string'),
      'parameter-name?': type('string'),
      'crs?': type('string'),
      'resolution-x?': type('string'),
      'resolution-y?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdArea = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/area',
    tags: ['Collection data queries'],
    summary: 'Query end point for area queries  of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the data area defined by the query parameters',
  })
  .input(
    type({
      coords: type('string').describe('Well Known Text Polygon definition'),
      'z?': 'string',
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'crs?': 'string',
      'resolution-x?': 'string',
      'resolution-y?': 'string',
      'f?': 'string',
      'limit?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdCube = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/cube',
    tags: ['Collection data queries'],
    summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
    description: 'Return the data values for the data Cube defined by the query parameters',
  })
  .input(
    type({
      bbox: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ).and(type('unknown[] == 4')),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ).and(type('unknown[] == 6')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'z?': type('string'),
      'resolution-z?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdCube = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/cube',
    tags: ['Collection data queries'],
    summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
    description: 'Return the data values for the data Cube defined by the query parameters',
  })
  .input(
    type({
      bbox: 'string',
      'z?': 'string',
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'crs?': 'string',
      'f?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdTrajectory = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/trajectory',
    tags: ['Collection data queries'],
    summary:
      'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdTrajectory = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/trajectory',
    tags: ['Collection data queries'],
    summary:
      'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  })
  .input(
    type({
      coords: type('string').describe('Well Known Text LineString definition'),
      'z?': 'string',
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'crs?': 'string',
      'f?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdCorridor = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/corridor',
    tags: ['Collection data queries'],
    summary:
      'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the Corridor defined by the query parameters',
  })
  .input(
    type({
      coords: type('string'),
      'corridor-width': type('string'),
      'width-units': type('string'),
      'corridor-height': type('string'),
      'height-units': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdCorridor = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/corridor',
    tags: ['Collection data queries'],
    summary:
      'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the Corridor defined by the query parameters',
  })
  .input(
    type({
      coords: type('string').describe('Well Known Text LineString definition'),
      'z?': 'string',
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'corridor-width': 'string',
      'width-units': 'string',
      'corridor-height': 'string',
      'height-units': 'string',
      'resolution-x?': 'string',
      'resolution-y?': 'string',
      'crs?': 'string',
      'f?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdItems = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/items',
    tags: ['Collection data queries'],
    summary: 'List available items',
    description: 'List the items available in the collection accessible via a unique identifier',
    successDescription: 'List of pre-existing items available for retrieval',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdItems = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/items',
    tags: ['Collection data queries'],
    summary: 'List available items',
    description: 'List the items available in the collection accessible via a unique identifier',
  })
  .input(type({ bbox: 'string', 'datetime?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdItemsItemId = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/items/{itemId}',
    tags: ['Collection data queries'],
    summary: 'Return item {itemId} from collection {collectionId}',
    description:
      'Query end point to retrieve data from collection {collectionId} using a unique identifier',
  })
  .input(type({ itemId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdItemsItemId = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/items/{itemId}',
    tags: ['Collection data queries'],
    summary: 'Return item {itemId} from collection {collectionId}',
    description:
      'Query end point to retrieve data from collection {collectionId} using a unique identifier',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstances = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances',
    tags: ['Instance metadata'],
    summary: 'List data instances of {collectionId}',
    description:
      'This will provide list of the avalable instances of the collection Use content negotiation to request HTML or JSON.',
    successDescription:
      'Metadata about the instance of {collectionId} collection shared by this API',
  })
  .output(
    type({
      links: type(Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems).array(),
      instances: type(
        Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdPosition = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/position',
    tags: ['Instance data queries'],
    summary:
      'Query end point for position queries of instance {instanceId} of collection {collectionId}',
    description: 'Query end point for position queries',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdPosition = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/position',
    tags: ['Instance data queries'],
    summary:
      'Query end point for position queries of instance {instanceId} of collection {collectionId}',
    description: 'Query end point for position queries',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdRadius = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/radius',
    tags: ['Instance data queries'],
    summary:
      'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
    description:
      'Query end point to return all data within a defined radius of the defined point location queries',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdRadius = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/radius',
    tags: ['Instance data queries'],
    summary:
      'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
    description:
      'Query end point to return all data within a defined radius of the defined point location queries',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdArea = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/area',
    tags: ['Instance data queries'],
    summary:
      'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the data area defined by the query parameters',
  })
  .input(type({ instanceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdArea = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/area',
    tags: ['Instance data queries'],
    summary:
      'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the data area defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdCube = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/cube',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
    description: 'Return the data values for the data Cube defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdCube = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/cube',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
    description: 'Return the data values for the data Cube defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdTrajectory = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/trajectory',
    tags: ['Instance data queries'],
    summary:
      'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdTrajectory = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/trajectory',
    tags: ['Instance data queries'],
    summary:
      'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdCorridor = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/corridor',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the Corridor defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdCorridor = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/corridor',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the Corridor defined by the query parameters',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLocations = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/locations',
    tags: ['Collection data queries'],
    summary: 'List available location identifers for the collection',
    description: 'List the locations available for the collection',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdLocations = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/locations',
    tags: ['Collection data queries'],
    summary: 'List available location identifers for the collection',
    description: 'List the locations available for the collection',
  })
  .input(type({ 'bbox?': 'string', 'datetime?': 'string', 'limit?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/locations/{locationId}',
    tags: ['Collection data queries'],
    summary: 'Query end point for queries of collection {collectionId} defined by a location id',
    description: 'Return data the for the location defined by locid',
  })
  .input(type({ locationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdLocationsLocationId = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/locations/{locationId}',
    tags: ['Collection data queries'],
    summary: 'Query end point for queries of collection {collectionId} defined by a location id',
    description: 'Return data the for the location defined by locid',
  })
  .input(
    type({
      'datetime?': 'string',
      'parameter-name?': 'string[]',
      'crs?': 'string',
      'f?': 'string',
      'limit?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdLocations = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/locations',
    tags: ['Instance data queries'],
    summary: 'List available location identifers for the instance',
    description: 'List the locations available for the instance of the collection',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdLocations = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/locations',
    tags: ['Instance data queries'],
    summary: 'List available location identifers for the instance',
    description: 'List the locations available for the instance of the collection',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdInstancesInstanceIdLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    tags: ['Instance data queries'],
    summary:
      'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
    description: 'Return data the for the location defined by locid',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdInstancesInstanceIdLocationsLocationId = os
  .route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    tags: ['Instance data queries'],
    summary:
      'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
    description: 'Return data the for the location defined by locid',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
