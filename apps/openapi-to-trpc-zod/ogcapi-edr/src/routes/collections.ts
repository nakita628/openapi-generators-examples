import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(
      z.object({
        bbox: z.xor([z.array(z.number()).length(4), z.array(z.number()).length(6)]).exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdPosition: t.procedure
    .input(z.object({ coords: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdPosition: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdRadius: t.procedure
    .input(z.object({ coords: z.string(), within: z.number(), 'within-units': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdRadius: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdArea: t.procedure
    .input(
      z.object({
        coords: z.string(),
        z: z.string().exactOptional(),
        'parameter-name': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          type: z
            .enum(['Coverage', 'CoverageCollection', 'Domain'])
            .meta({ description: 'Coverage domain type' }),
          domainType: z.string().exactOptional(),
          coverages: z
            .array(
              z.object({
                type: z.literal('Coverage').meta({ description: 'Coverage domain type' }),
                domain: z
                  .object({
                    type: z.literal('Domain'),
                    domainType: z.string().exactOptional(),
                    axes: z.xor([
                      z
                        .object({
                          x: z
                            .xor([
                              z
                                .intersection(
                                  z.lazy(
                                    () =>
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                  ),
                                  z.strictObject({
                                    values: z.any().exactOptional(),
                                    bounds: z.any().exactOptional(),
                                  }),
                                )
                                .meta({
                                  description:
                                    'Axis defined by list of numeric axis values and optional bounds',
                                }),
                              z
                                .strictObject({
                                  start: z.number(),
                                  stop: z.number(),
                                  num: z.int().min(1),
                                })
                                .meta({ description: 'A regularly-spaced numeric axis' }),
                            ])
                            .meta({ description: 'Simple axis with numeric values' }),
                          y: z.lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                          ),
                          z: z
                            .lazy(
                              () =>
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                            )
                            .exactOptional(),
                          t: z
                            .intersection(
                              z
                                .object({
                                  dataType: z
                                    .string()
                                    .refine((val) => !['primitive'].includes(val))
                                    .exactOptional(),
                                  values: z
                                    .array(z.any())
                                    .min(1)
                                    .refine((val) => new Set(val).size === val.length),
                                  coordinates: z.array(z.string()).min(2).exactOptional(),
                                  bounds: z
                                    .array(z.any())
                                    .min(2)
                                    .meta({
                                      description:
                                        'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Base schema for values-based axis schemas' }),
                              z.strictObject({
                                values: z.any().exactOptional(),
                                bounds: z.any().exactOptional(),
                              }),
                            )
                            .meta({
                              description: 'Simple axis with string values (e.g. time strings)',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Grid domain: x and y are required, z and t optional',
                        }),
                      z
                        .object({
                          axes: z
                            .object({
                              composite: z
                                .intersection(
                                  z.lazy(
                                    () =>
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                  ),
                                  z.strictObject({
                                    dataType: z.literal('tuple'),
                                    values: z.any(),
                                    coordinates: z.any(),
                                  }),
                                )
                                .meta({ description: 'Tuple-based axis' }),
                              z: z
                                .lazy(
                                  () =>
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Trajectory domain: mandatory composite axis and optional z axis',
                        }),
                    ]),
                    referencing: z
                      .array(
                        z.lazy(
                          () =>
                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesReferencingItems,
                        ),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'A Domain, which defines a set of positions and their extent in one or more referencing systems',
                  }),
                ranges: z.record(
                  z.string(),
                  z.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesRangesAdditionalProperties,
                  ),
                ),
              }),
            )
            .exactOptional(),
          parameters: z
            .record(
              z.string(),
              z.lazy(
                () =>
                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItems,
              ),
            )
            .exactOptional(),
          ranges: z
            .record(
              z.string(),
              z
                .xor([
                  z.object({ values: z.any().exactOptional() }),
                  z.object({ values: z.any().exactOptional() }),
                  z.object({ values: z.any().exactOptional() }),
                  z.object({ shape: z.any(), axisNames: z.any() }),
                ])
                .meta({
                  description:
                    'Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order',
                }),
            )
            .exactOptional(),
          referencing: z
            .array(
              z
                .object({
                  coordinates: z.array(z.string()).min(1),
                  system: z.xor([
                    z
                      .object({ calendar: z.string(), timeScale: z.string().exactOptional() })
                      .meta({ description: 'Temporal reference system' }),
                    z
                      .object({
                        id: z.string().exactOptional(),
                        label: z
                          .lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          )
                          .exactOptional(),
                        description: z
                          .lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          )
                          .exactOptional(),
                        targetConcept: z.object({
                          id: z.string().exactOptional(),
                          label: z.lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          ),
                          description: z
                            .lazy(
                              () =>
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            )
                            .exactOptional(),
                        }),
                        identifiers: z
                          .record(
                            z.string(),
                            z.object({
                              id: z.string().exactOptional(),
                              label: z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              ),
                              description: z
                                .lazy(
                                  () =>
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                )
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({ description: 'An identifier-based reference system' }),
                  ]),
                })
                .meta({
                  description:
                    'Reference System Connection object: connects coordinates to reference systems',
                }),
            )
            .min(1)
            .exactOptional(),
        })
        .meta({
          description:
            'A geospatial coverage interchange format based on JavaScript Object Notation (JSON)',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdArea: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCube: t.procedure
    .input(
      z.object({
        bbox: z.xor([z.array(z.number()).length(4), z.array(z.number()).length(6)]),
        z: z.string().exactOptional(),
        'resolution-z': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCube: t.procedure
    .input(
      z.object({
        bbox: z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdTrajectory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdTrajectory: t.procedure
    .input(
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCorridor: t.procedure
    .input(
      z.object({
        coords: z.string(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCorridor: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdItems: t.procedure
    .output(Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(z.object({ bbox: z.string(), datetime: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdItemsItemId: t.procedure
    .input(z.object({ itemId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItemsItemId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstances: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdInstancesInstanceIdPosition: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdPosition: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdRadius: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdRadius: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdArea: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdInstancesInstanceIdArea: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdCube: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdCube: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdTrajectory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdTrajectory: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdCorridor: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdCorridor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdLocations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdLocations: t.procedure
    .input(
      z.object({
        bbox: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLocationsLocationId: t.procedure
    .input(z.object({ locationId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLocationsLocationId: t.procedure
    .input(
      z.object({
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdInstancesInstanceIdLocations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdLocations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdLocationsLocationId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdLocationsLocationId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
