import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Capabilities'],
      summary: 'landing page of this API',
      description:
        'The landing page provides links to the API definition, the Conformance statements and the metadata about the feature data in this dataset.',
      successDescription: 'links to the API capabilities',
    })
    .input(z.object({ f: z.string().exactOptional() }))
    .output(
      z.object({
        title: z
          .string()
          .meta({ examples: ['Meteorological data server'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
            ],
          })
          .exactOptional(),
        links: z
          .array(
            z.object({
              href: z
                .string()
                .meta({
                  examples: ['https://example.com/collections/monitoringsites/locations/1234'],
                }),
              rel: z.string().meta({ examples: ['alternate'] }),
              type: z
                .string()
                .meta({ examples: ['application/geo+json'] })
                .exactOptional(),
              hreflang: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Monitoring site name'] })
                .exactOptional(),
              length: z.int().exactOptional(),
              templated: z
                .boolean()
                .meta({
                  description:
                    'defines if the link href value is a template with values requiring replacement',
                })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              {
                href: 'https://example.org/edr/collections',
                hreflang: 'en',
                rel: 'data',
                type: 'application/json',
                title: '',
              },
            ],
          }),
        keywords: z
          .array(z.string())
          .meta({ examples: ['Temperature'] })
          .exactOptional(),
        provider: z
          .object({
            name: z
              .string()
              .meta({ description: 'Name of organization providing the service' })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: 'Link to service providers website' })
              .exactOptional(),
          })
          .exactOptional(),
        contact: z
          .object({
            email: z
              .string()
              .meta({ description: 'Email address of service provider' })
              .exactOptional(),
            phone: z
              .string()
              .meta({ description: 'Phone number of service provider' })
              .exactOptional(),
            fax: z.string().meta({ description: 'Fax number of service provider' }).exactOptional(),
            hours: z.string().exactOptional(),
            instructions: z.string().exactOptional(),
            address: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            city: z.string().exactOptional(),
            stateorprovince: z.string().exactOptional(),
            country: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getConformance: oc
    .route({
      method: 'GET',
      path: '/conformance',
      tags: ['Capabilities'],
      summary: 'Information about standards that this API conforms to',
      description:
        'List all requirements classes specified in a standard that the server conforms to',
      successDescription: 'URIs of all requirements classes supported by the server',
    })
    .output(z.object({ conformsTo: z.array(z.string()) })),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Capabilities'],
      summary: 'List the avialable collections from the service',
      successDescription: 'Metadata about the Environmental data collections shared by this API',
    })
    .input(
      z.object({
        bbox: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(4),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(6),
            ),
          ])
          .exactOptional(),
        datetime: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        links: z
          .array(
            z.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
          )
          .meta({
            examples: [
              {
                href: 'https://example.org/edr/collections',
                hreflang: 'en',
                rel: 'self',
                type: 'application/yaml',
              },
            ],
          }),
        collections: z.array(
          Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
        ),
      }),
    ),
  getCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}',
      tags: ['Collection metadata'],
      summary: 'List query types supported by the collection',
      description:
        'This will provide information about the query types that are supported by the chosen collection Use content negotiation to request HTML or JSON',
      successDescription: 'Metadata about the {collectionId} collection shared by this API',
    })
    .input(z.object({ collectionId: z.string() }))
    .output(
      z.object({
        links: z
          .array(
            z.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
          )
          .meta({
            examples: [
              {
                href: 'https://example.org/service/description.html',
                hreflang: 'en',
                rel: 'service-doc',
                type: 'text/html',
                title: '',
              },
            ],
          }),
        id: z.string().meta({ description: 'id of the collection', examples: ['Metar data'] }),
        title: z
          .string()
          .meta({ description: 'title of the collection', examples: ['Metar observations'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'description of the collection',
            examples: ['Last 24 hours Metar observations'],
          })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .meta({ description: 'List of keywords which help to describe the collection' })
          .exactOptional(),
        extent: z
          .object({
            spatial: z
              .object({
                bbox: z
                  .array(
                    z
                      .xor([z.array(z.number()).length(4), z.array(z.number()).length(6)])
                      .meta({
                        description:
                          'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                      }),
                  )
                  .min(1)
                  .meta({
                    description:
                      'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                    examples: [[[-180, -90, 180, 90]]],
                  }),
                values: z
                  .object({
                    x: z
                      .array(z.string())
                      .meta({
                        description:
                          'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                      }),
                    y: z
                      .array(z.string())
                      .meta({
                        description:
                          'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
                      }),
                  })
                  .meta({
                    description:
                      'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                  })
                  .exactOptional(),
                crs: z
                  .string()
                  .default(
                    'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
                  )
                  .meta({
                    description:
                      'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                  }),
                name: z
                  .string()
                  .meta({ description: 'Name of the vertical coordinate reference system' })
                  .exactOptional(),
              })
              .meta({ description: 'The spatial extent of the information in the collection.' })
              .exactOptional(),
            temporal: z
              .object({
                interval: z
                  .array(
                    z
                      .array(z.string().nullable())
                      .length(2)
                      .meta({
                        description:
                          'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                      }),
                  )
                  .min(1)
                  .meta({
                    description: 'RFC3339 compliant Date and Time',
                    examples: [[['2020-11-12T12:15Z', '2020-11-12T12:15Z']]],
                  }),
                values: z
                  .array(
                    z
                      .string()
                      .nullable()
                      .meta({
                        examples: [
                          [
                            'R12/2022-01-14T09:00Z/PT1H',
                            'R4/2022-01-14T21:00Z/PT3H',
                            'R4/2022-01-15T09:00Z/PT6H',
                          ],
                        ],
                      }),
                  )
                  .min(1)
                  .meta({
                    description:
                      'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                  })
                  .exactOptional(),
                trs: z
                  .string()
                  .default('https://www.opengis.net/def/uom/ISO-8601/0/Gregorian')
                  .meta({
                    description:
                      'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                    examples: [
                      'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
                    ],
                  }),
                name: z
                  .string()
                  .meta({ description: 'Name of the temporal coordinate reference system' })
                  .exactOptional(),
              })
              .meta({ description: 'The temporal extent of the information in the collection.' })
              .exactOptional(),
            vertical: z
              .object({
                interval: z
                  .array(
                    z
                      .array(z.string().nullable())
                      .min(1)
                      .meta({
                        description:
                          'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                        examples: [[['2', '100']]],
                      }),
                  )
                  .min(1)
                  .meta({
                    description:
                      'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                  }),
                values: z
                  .array(
                    z
                      .string()
                      .nullable()
                      .meta({ examples: [['R20/1000/-50']] }),
                  )
                  .min(1)
                  .meta({
                    description:
                      'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                  })
                  .exactOptional(),
                vrs: z
                  .string()
                  .default(
                    'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                  )
                  .meta({
                    description:
                      'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                    examples: [
                      'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                    ],
                  }),
                name: z
                  .string()
                  .meta({ description: 'Name of the vertical coordinate reference system' })
                  .exactOptional(),
              })
              .meta({ description: 'The vertical extent of the information in the collection.' })
              .exactOptional(),
            custom: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'The name of the custom dimension.',
                        examples: ['members'],
                      }),
                    interval: z
                      .array(
                        z
                          .array(z.string().nullable())
                          .min(1)
                          .meta({
                            description: 'minimum and maximum vakues of the custom interval.',
                            examples: [[['0', '50']]],
                          }),
                      )
                      .min(1)
                      .meta({
                        description:
                          'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                      }),
                    values: z
                      .array(
                        z
                          .string()
                          .nullable()
                          .meta({ examples: [['R20/0/5']] }),
                      )
                      .min(1)
                      .meta({
                        description:
                          'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                      })
                      .exactOptional(),
                    reference: z
                      .string()
                      .meta({
                        description: 'URI to a definition or description of the custom dimension',
                        examples: ['https://en.wikipedia.org/wiki/Percentile'],
                      }),
                  })
                  .meta({ description: 'custom dimension defintion' }),
              )
              .meta({ description: 'The custom extents available in the collection.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
          }),
        data_queries: z
          .object({
            position: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            radius: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            area: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            cube: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            trajectory: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            corridor: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            locations: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            items: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            instances: z
              .object({
                link: z
                  .lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: 'Detailed information relevant to individual query types' }),
        crs: z
          .array(z.string())
          .meta({
            description:
              'list of the coordinate reference systems the collection results can support',
          }),
        output_formats: z
          .array(z.string())
          .meta({
            description: 'list of formats the results can be presented in',
            examples: ['CoverageJSON'],
          }),
        parameter_names: z
          .record(z.string(), z.any())
          .meta({ description: 'list of the data parameters available in the collection' }),
      }),
    ),
  getCollectionsCollectionIdPosition: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/position',
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
    })
    .input(z.object({ coords: z.string() })),
  postCollectionsCollectionIdPosition: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/position',
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
    })
    .input(
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Point definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdRadius: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/radius',
      tags: ['Collection data queries'],
      summary: 'Query end point for radius queries  of collection {collectionId}',
      description:
        'Query end point for to return values within a defined radius of a point queries',
    })
    .input(
      z.object({
        coords: z.string(),
        within: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'within-units': z.string(),
      }),
    ),
  postCollectionsCollectionIdRadius: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/radius',
      tags: ['Collection data queries'],
      summary: 'Query end point for radius queries  of collection {collectionId}',
      description:
        'Query end point for to return values within a defined radius of a point queries',
    })
    .input(
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Point definition' }),
        within: z.number(),
        'within-units': z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdArea: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/area',
      tags: ['Collection data queries'],
      summary:
        'Query end point for area queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      successDescription:
        'Data ranges required to construct valid queries for the choosen data collection',
    })
    .input(
      z.object({
        coords: z.string(),
        z: z.string().exactOptional(),
        'parameter-name': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  postCollectionsCollectionIdArea: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/area',
      tags: ['Collection data queries'],
      summary:
        'Query end point for area queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
    })
    .input(
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Polygon definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdCube: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/cube',
      tags: ['Collection data queries'],
      summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
    })
    .input(
      z.object({
        bbox: z.union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(4),
          ),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(6),
          ),
        ]),
        z: z.string().exactOptional(),
        'resolution-z': z.string().exactOptional(),
      }),
    ),
  postCollectionsCollectionIdCube: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/cube',
      tags: ['Collection data queries'],
      summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
    })
    .input(
      z.object({
        bbox: z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdTrajectory: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/trajectory',
    tags: ['Collection data queries'],
    summary:
      'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  }),
  postCollectionsCollectionIdTrajectory: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/trajectory',
      tags: ['Collection data queries'],
      summary:
        'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
    })
    .input(
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdCorridor: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/corridor',
      tags: ['Collection data queries'],
      summary:
        'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
    })
    .input(
      z.object({
        coords: z.string(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
      }),
    ),
  postCollectionsCollectionIdCorridor: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/corridor',
      tags: ['Collection data queries'],
      summary:
        'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
    })
    .input(
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdItems: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/items',
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
      successDescription: 'List of pre-existing items available for retrieval',
    })
    .output(z.string()),
  postCollectionsCollectionIdItems: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/items',
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
    })
    .input(z.object({ bbox: z.string(), datetime: z.string().exactOptional() })),
  getCollectionsCollectionIdItemsItemId: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/items/{itemId}',
      tags: ['Collection data queries'],
      summary: 'Return item {itemId} from collection {collectionId}',
      description:
        'Query end point to retrieve data from collection {collectionId} using a unique identifier',
    })
    .input(z.object({ itemId: z.string() })),
  postCollectionsCollectionIdItemsItemId: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/items/{itemId}',
    tags: ['Collection data queries'],
    summary: 'Return item {itemId} from collection {collectionId}',
    description:
      'Query end point to retrieve data from collection {collectionId} using a unique identifier',
  }),
  getCollectionsCollectionIdInstances: oc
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
      z.object({
        links: z
          .array(
            z.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
          )
          .meta({
            examples: [
              {
                href: 'https://example.org/edr/collections/the_collection_id/instances',
                hreflang: 'en',
                rel: 'self',
                type: 'application/json',
              },
            ],
          }),
        instances: z.array(
          Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
        ),
      }),
    ),
  getCollectionsCollectionIdInstancesInstanceIdPosition: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/position',
    tags: ['Instance data queries'],
    summary:
      'Query end point for position queries of instance {instanceId} of collection {collectionId}',
    description: 'Query end point for position queries',
  }),
  postCollectionsCollectionIdInstancesInstanceIdPosition: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/position',
    tags: ['Instance data queries'],
    summary:
      'Query end point for position queries of instance {instanceId} of collection {collectionId}',
    description: 'Query end point for position queries',
  }),
  getCollectionsCollectionIdInstancesInstanceIdRadius: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/radius',
    tags: ['Instance data queries'],
    summary:
      'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
    description:
      'Query end point to return all data within a defined radius of the defined point location queries',
  }),
  postCollectionsCollectionIdInstancesInstanceIdRadius: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/radius',
    tags: ['Instance data queries'],
    summary:
      'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
    description:
      'Query end point to return all data within a defined radius of the defined point location queries',
  }),
  getCollectionsCollectionIdInstancesInstanceIdArea: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/instances/{instanceId}/area',
      tags: ['Instance data queries'],
      summary:
        'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
    })
    .input(z.object({ instanceId: z.string() })),
  postCollectionsCollectionIdInstancesInstanceIdArea: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/area',
    tags: ['Instance data queries'],
    summary:
      'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the data area defined by the query parameters',
  }),
  getCollectionsCollectionIdInstancesInstanceIdCube: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/cube',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
    description: 'Return the data values for the data Cube defined by the query parameters',
  }),
  postCollectionsCollectionIdInstancesInstanceIdCube: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/cube',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
    description: 'Return the data values for the data Cube defined by the query parameters',
  }),
  getCollectionsCollectionIdInstancesInstanceIdTrajectory: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/trajectory',
    tags: ['Instance data queries'],
    summary:
      'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  }),
  postCollectionsCollectionIdInstancesInstanceIdTrajectory: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/trajectory',
    tags: ['Instance data queries'],
    summary:
      'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
    description: 'Return the data values for the data Polygon defined by the query parameters',
  }),
  getCollectionsCollectionIdInstancesInstanceIdCorridor: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/corridor',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the Corridor defined by the query parameters',
  }),
  postCollectionsCollectionIdInstancesInstanceIdCorridor: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/corridor',
    tags: ['Instance data queries'],
    summary:
      'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
    description: 'Return the data values for the Corridor defined by the query parameters',
  }),
  getCollectionsCollectionIdLocations: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/locations',
    tags: ['Collection data queries'],
    summary: 'List available location identifers for the collection',
    description: 'List the locations available for the collection',
  }),
  postCollectionsCollectionIdLocations: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/locations',
      tags: ['Collection data queries'],
      summary: 'List available location identifers for the collection',
      description: 'List the locations available for the collection',
    })
    .input(
      z.object({
        bbox: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/locations/{locationId}',
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
    })
    .input(z.object({ locationId: z.string() })),
  postCollectionsCollectionIdLocationsLocationId: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/locations/{locationId}',
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
    })
    .input(
      z.object({
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
  getCollectionsCollectionIdInstancesInstanceIdLocations: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/locations',
    tags: ['Instance data queries'],
    summary: 'List available location identifers for the instance',
    description: 'List the locations available for the instance of the collection',
  }),
  postCollectionsCollectionIdInstancesInstanceIdLocations: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/locations',
    tags: ['Instance data queries'],
    summary: 'List available location identifers for the instance',
    description: 'List the locations available for the instance of the collection',
  }),
  getCollectionsCollectionIdInstancesInstanceIdLocationsLocationId: oc.route({
    method: 'GET',
    path: '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    tags: ['Instance data queries'],
    summary:
      'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
    description: 'Return data the for the location defined by locid',
  }),
  postCollectionsCollectionIdInstancesInstanceIdLocationsLocationId: oc.route({
    method: 'POST',
    path: '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    tags: ['Instance data queries'],
    summary:
      'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
    description: 'Return data the for the location defined by locid',
  }),
}
