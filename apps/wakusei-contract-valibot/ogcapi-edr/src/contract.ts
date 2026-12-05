import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ f: v.optional(v.string()) }))
    .output(
      v.object({
        title: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Meteorological data server'] })),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
              ],
            }),
          ),
        ),
        links: v.pipe(
          v.array(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://example.com/collections/monitoringsites/locations/1234'],
                }),
              ),
              rel: v.pipe(v.string(), v.metadata({ examples: ['alternate'] })),
              type: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['application/geo+json'] })),
              ),
              hreflang: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Monitoring site name'] })),
              ),
              length: v.optional(v.pipe(v.number(), v.integer())),
              templated: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'defines if the link href value is a template with values requiring replacement',
                  ),
                ),
              ),
            }),
          ),
          v.metadata({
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
        ),
        keywords: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: ['Temperature'] })),
        ),
        provider: v.optional(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('Name of organization providing the service')),
              url: v.pipe(v.string(), v.description('Link to service providers website')),
            }),
          ),
        ),
        contact: v.optional(
          v.partial(
            v.object({
              email: v.pipe(v.string(), v.description('Email address of service provider')),
              phone: v.pipe(v.string(), v.description('Phone number of service provider')),
              fax: v.pipe(v.string(), v.description('Fax number of service provider')),
              hours: v.string(),
              instructions: v.string(),
              address: v.string(),
              postalCode: v.string(),
              city: v.string(),
              stateorprovince: v.string(),
              country: v.string(),
            }),
          ),
        ),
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
    .output(v.object({ conformsTo: v.array(v.string()) })),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Capabilities'],
      summary: 'List the avialable collections from the service',
      successDescription: 'Metadata about the Environmental data collections shared by this API',
    })
    .input(
      v.object({
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              oneOf: [
                { items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 },
                { items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 },
              ],
            }),
            v.union([
              v.pipe(
                v.unknown(),
                v.metadata({ items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 }),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
                v.length(4),
              ),
              v.pipe(
                v.unknown(),
                v.metadata({ items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 }),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
                v.length(6),
              ),
            ]),
          ),
        ),
        datetime: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        links: v.pipe(
          v.array(
            v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
          ),
          v.metadata({
            examples: [
              {
                href: 'https://example.org/edr/collections',
                hreflang: 'en',
                rel: 'self',
                type: 'application/yaml',
              },
            ],
          }),
        ),
        collections: v.array(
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
    .input(v.object({ collectionId: v.string() }))
    .output(
      v.object({
        links: v.pipe(
          v.array(
            v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
          ),
          v.metadata({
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
        ),
        id: v.pipe(
          v.string(),
          v.description('id of the collection'),
          v.metadata({ examples: ['Metar data'] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('title of the collection'),
            v.metadata({ examples: ['Metar observations'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('description of the collection'),
            v.metadata({ examples: ['Last 24 hours Metar observations'] }),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of keywords which help to describe the collection'),
          ),
        ),
        extent: v.pipe(
          v.partial(
            v.object({
              spatial: v.pipe(
                v.object({
                  bbox: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.union([
                            v.pipe(v.array(v.number()), v.length(4)),
                            v.pipe(v.array(v.number()), v.length(6)),
                          ]),
                          v.description(
                            'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                          ),
                        ),
                      ),
                      v.minLength(1),
                    ),
                    v.description(
                      'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                    ),
                    v.metadata({ examples: [[[-180, -90, 180, 90]]] }),
                  ),
                  values: v.optional(
                    v.pipe(
                      v.object({
                        x: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                          ),
                        ),
                        y: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
                          ),
                        ),
                      }),
                      v.description(
                        'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                      ),
                    ),
                  ),
                  crs: v.pipe(
                    v.optional(
                      v.string(),
                      'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
                    ),
                    v.description(
                      'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                    ),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Name of the vertical coordinate reference system'),
                    ),
                  ),
                }),
                v.description('The spatial extent of the information in the collection.'),
              ),
              temporal: v.pipe(
                v.object({
                  interval: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.array(v.nullable(v.string())), v.length(2)),
                          v.description(
                            'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                          ),
                        ),
                      ),
                      v.minLength(1),
                    ),
                    v.description('RFC3339 compliant Date and Time'),
                    v.metadata({ examples: [[['2020-11-12T12:15Z', '2020-11-12T12:15Z']]] }),
                  ),
                  values: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.nullable(v.string()),
                            v.metadata({
                              examples: [
                                [
                                  'R12/2022-01-14T09:00Z/PT1H',
                                  'R4/2022-01-14T21:00Z/PT3H',
                                  'R4/2022-01-15T09:00Z/PT6H',
                                ],
                              ],
                            }),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description(
                        'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                      ),
                    ),
                  ),
                  trs: v.pipe(
                    v.optional(v.string(), 'https://www.opengis.net/def/uom/ISO-8601/0/Gregorian'),
                    v.description(
                      'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                    ),
                    v.metadata({
                      examples: [
                        'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
                      ],
                    }),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Name of the temporal coordinate reference system'),
                    ),
                  ),
                }),
                v.description('The temporal extent of the information in the collection.'),
              ),
              vertical: v.pipe(
                v.object({
                  interval: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.array(v.nullable(v.string())), v.minLength(1)),
                          v.description(
                            'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                          ),
                          v.metadata({ examples: [[['2', '100']]] }),
                        ),
                      ),
                      v.minLength(1),
                    ),
                    v.description(
                      'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                    ),
                  ),
                  values: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.nullable(v.string()),
                            v.metadata({ examples: [['R20/1000/-50']] }),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description(
                        'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                      ),
                    ),
                  ),
                  vrs: v.pipe(
                    v.optional(
                      v.string(),
                      'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                    ),
                    v.description(
                      'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                    ),
                    v.metadata({
                      examples: [
                        'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                      ],
                    }),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Name of the vertical coordinate reference system'),
                    ),
                  ),
                }),
                v.description('The vertical extent of the information in the collection.'),
              ),
              custom: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The name of the custom dimension.'),
                        v.metadata({ examples: ['members'] }),
                      ),
                      interval: v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.pipe(v.array(v.nullable(v.string())), v.minLength(1)),
                              v.description('minimum and maximum vakues of the custom interval.'),
                              v.metadata({ examples: [[['0', '50']]] }),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        v.description(
                          'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.nullable(v.string()),
                                v.metadata({ examples: [['R20/0/5']] }),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description(
                            'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                          ),
                        ),
                      ),
                      reference: v.pipe(
                        v.string(),
                        v.description('URI to a definition or description of the custom dimension'),
                        v.metadata({ examples: ['https://en.wikipedia.org/wiki/Percentile'] }),
                      ),
                    }),
                    v.description('custom dimension defintion'),
                  ),
                ),
                v.description('The custom extents available in the collection.'),
              ),
            }),
          ),
          v.description(
            'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
          ),
        ),
        data_queries: v.pipe(
          v.partial(
            v.object({
              position: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              radius: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              area: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              cube: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              trajectory: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              corridor: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              locations: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              items: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
              instances: v.partial(
                v.object({
                  link: v.lazy(
                    () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ),
                }),
              ),
            }),
          ),
          v.description('Detailed information relevant to individual query types'),
        ),
        crs: v.pipe(
          v.array(v.string()),
          v.description(
            'list of the coordinate reference systems the collection results can support',
          ),
        ),
        output_formats: v.pipe(
          v.array(v.string()),
          v.description('list of formats the results can be presented in'),
          v.metadata({ examples: ['CoverageJSON'] }),
        ),
        parameter_names: v.pipe(
          v.record(v.string(), v.any()),
          v.description('list of the data parameters available in the collection'),
        ),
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
    .input(v.object({ coords: v.string() })),
  postCollectionsCollectionIdPosition: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/position',
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
    })
    .input(
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text Point definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
        limit: v.optional(v.number()),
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
      v.object({
        coords: v.string(),
        within: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'within-units': v.string(),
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
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text Point definition')),
        within: v.number(),
        'within-units': v.string(),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
        limit: v.optional(v.number()),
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
      v.object({
        coords: v.string(),
        z: v.optional(v.string()),
        'parameter-name': v.optional(v.string()),
        crs: v.optional(v.string()),
        'resolution-x': v.optional(v.string()),
        'resolution-y': v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text Polygon definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        'resolution-x': v.optional(v.string()),
        'resolution-y': v.optional(v.string()),
        f: v.optional(v.string()),
        limit: v.optional(v.number()),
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
      v.object({
        bbox: v.pipe(
          v.unknown(),
          v.metadata({
            oneOf: [
              { items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 },
              { items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 },
            ],
          }),
          v.union([
            v.pipe(
              v.unknown(),
              v.metadata({ items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
              v.length(4),
            ),
            v.pipe(
              v.unknown(),
              v.metadata({ items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
              v.length(6),
            ),
          ]),
        ),
        z: v.optional(v.string()),
        'resolution-z': v.optional(v.string()),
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
      v.object({
        bbox: v.string(),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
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
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text LineString definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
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
      v.object({
        coords: v.string(),
        'corridor-width': v.string(),
        'width-units': v.string(),
        'corridor-height': v.string(),
        'height-units': v.string(),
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
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text LineString definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        'corridor-width': v.string(),
        'width-units': v.string(),
        'corridor-height': v.string(),
        'height-units': v.string(),
        'resolution-x': v.optional(v.string()),
        'resolution-y': v.optional(v.string()),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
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
    .output(v.string()),
  postCollectionsCollectionIdItems: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/items',
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
    })
    .input(v.object({ bbox: v.string(), datetime: v.optional(v.string()) })),
  getCollectionsCollectionIdItemsItemId: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/items/{itemId}',
      tags: ['Collection data queries'],
      summary: 'Return item {itemId} from collection {collectionId}',
      description:
        'Query end point to retrieve data from collection {collectionId} using a unique identifier',
    })
    .input(v.object({ itemId: v.string() })),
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
      v.object({
        links: v.pipe(
          v.array(
            v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
          ),
          v.metadata({
            examples: [
              {
                href: 'https://example.org/edr/collections/the_collection_id/instances',
                hreflang: 'en',
                rel: 'self',
                type: 'application/json',
              },
            ],
          }),
        ),
        instances: v.array(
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
    .input(v.object({ instanceId: v.string() })),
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
    .input(v.partial(v.object({ bbox: v.string(), datetime: v.string(), limit: v.number() }))),
  getCollectionsCollectionIdLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionId}/locations/{locationId}',
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
    })
    .input(v.object({ locationId: v.string() })),
  postCollectionsCollectionIdLocationsLocationId: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionId}/locations/{locationId}',
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
    })
    .input(
      v.partial(
        v.object({
          datetime: v.string(),
          'parameter-name': v.array(v.string()),
          crs: v.string(),
          f: v.string(),
          limit: v.number(),
        }),
      ),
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
