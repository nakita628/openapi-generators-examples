import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChartAxesSchema,
  ChartAxisDataTypesSchema,
  ChartChartDataDTOSchema,
  ChartChartDataSchema,
  ChartChartsDetailsSchema,
  ChartChartsSchema,
  ChartColumnCollectionsSchema,
  ChartColumnsSchema,
  ChartDataPointsSchema,
  ChartPlotTypeSchema,
  ChartRowColSchema,
  ChartRowCollectionsSchema,
  ChartRowNameFormatTypesSchema,
  ChartRowsSchema,
  ChildObjectsSchema,
  OoxmlDTOSchema,
} from '../components'

export const getChartsAxesId = os
  .route({
    method: 'GET',
    path: '/Charts/Axes/{id}',
    tags: ['Charts/Axes'],
    summary: 'Axes: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Axes object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartAxesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsAxisDataTypes = os
  .route({
    method: 'GET',
    path: '/Charts/AxisDataTypes',
    tags: ['Charts/AxisDataTypes'],
    summary: 'AxisDataTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the AxisDataTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
    successDescription: 'Success',
  })
  .output(v.array(ChartAxisDataTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsAxisDataTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Charts/AxisDataTypes/TypeId/{type_id}',
    tags: ['Charts/AxisDataTypes'],
    summary: 'AxisDataTypes: Get By Type Id',
    description:
      'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      type_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ChartAxisDataTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsAxisDataTypesId = os
  .route({
    method: 'GET',
    path: '/Charts/AxisDataTypes/{id}',
    tags: ['Charts/AxisDataTypes'],
    summary: 'AxisDataTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a AxisDataTypes object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(ChartAxisDataTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsChartDataId = os
  .route({
    method: 'GET',
    path: '/Charts/ChartData/{id}',
    tags: ['Charts/ChartData'],
    summary: 'ChartData: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ChartData object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartChartDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsChartUpdateId = os
  .route({
    method: 'GET',
    path: '/Charts/ChartUpdate/{id}',
    tags: ['Charts'],
    summary: 'Charts: Get Chart Data',
    description:
      'Gets a ChartDataDTO object, usually used for downstream analytics and chart updates',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(ChartChartDataDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChartsChartUpdateId = os
  .route({
    method: 'PUT',
    path: '/Charts/ChartUpdate/{id}',
    tags: ['Charts'],
    summary: 'Charts: Update Chart Data',
    description: 'Simplifies chart update by allowing users to supply data via ChartDataDTO',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Chart Id'),
      ),
      categoryNames: v.optional(v.nullable(v.array(v.string()))),
      chartId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      dataPoints: v.optional(v.nullable(v.array(v.array(v.number())))),
      seriesNames: v.optional(v.nullable(v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsChildObjectsId = os
  .route({
    method: 'GET',
    path: '/Charts/ChildObjects/{id}',
    tags: ['Charts'],
    summary: 'Charts: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this Chart and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(ChildObjectsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsColumnCollectionsId = os
  .route({
    method: 'GET',
    path: '/Charts/ColumnCollections/{id}',
    tags: ['Charts/ColumnCollections'],
    summary: 'ColumnCollections: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ColumnCollections object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartColumnCollectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsColumnsId = os
  .route({
    method: 'GET',
    path: '/Charts/Columns/{id}',
    tags: ['Charts/Columns'],
    summary: 'Columns: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartColumnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsDataPointsId = os
  .route({
    method: 'GET',
    path: '/Charts/DataPoints/{id}',
    tags: ['Charts/DataPoints'],
    summary: 'DataPoints: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a DataPoints object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartDataPointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsDetailsId = os
  .route({
    method: 'GET',
    path: '/Charts/Details/{id}',
    tags: ['Charts'],
    summary: 'Charts: Get Details',
    description: 'Returns object metadata and information about relative dependent objects ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartChartsDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/Charts/OpenOfficeXml/{id}',
    tags: ['Charts'],
    summary: 'Charts: Get Underlying Xml',
    description:
      'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Chart object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Chart objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      updated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(OoxmlDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChartsOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/Charts/OpenOfficeXml/{id}',
    tags: ['Charts'],
    summary: 'Charts: Modify Underlying Xml',
    description:
      'Directly eidt the underlying xml of a Chart object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Chart objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      openOfficeXml: v.optional(v.nullable(v.string())),
      type: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsPlotType = os
  .route({
    method: 'GET',
    path: '/Charts/PlotType',
    tags: ['Charts/PlotType'],
    summary: 'PlotType: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the PlotType type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
    successDescription: 'Success',
  })
  .output(v.array(ChartPlotTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsPlotTypeTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Charts/PlotType/TypeId/{type_id}',
    tags: ['Charts/PlotType'],
    summary: 'PlotType: Get By Type Id',
    description:
      'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      type_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ChartPlotTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsPlotTypeId = os
  .route({
    method: 'GET',
    path: '/Charts/PlotType/{id}',
    tags: ['Charts/PlotType'],
    summary: 'PlotType: Get by Id',
    description: 'Get by Id: Use this method to retrieve a PlotType object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(ChartPlotTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowCol = os
  .route({
    method: 'GET',
    path: '/Charts/RowCol',
    tags: ['Charts/RowCol'],
    summary: 'RowCol: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the RowCol type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
    successDescription: 'Success',
  })
  .output(v.array(ChartRowColSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowColTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Charts/RowCol/TypeId/{type_id}',
    tags: ['Charts/RowCol'],
    summary: 'RowCol: Get By Type Id',
    description:
      'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      type_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ChartRowColSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowColId = os
  .route({
    method: 'GET',
    path: '/Charts/RowCol/{id}',
    tags: ['Charts/RowCol'],
    summary: 'RowCol: Get by Id',
    description: 'Get by Id: Use this method to retrieve a RowCol object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(ChartRowColSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowCollectionsId = os
  .route({
    method: 'GET',
    path: '/Charts/RowCollections/{id}',
    tags: ['Charts/RowCollections'],
    summary: 'RowCollections: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a RowCollections object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartRowCollectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowNameFormatTypes = os
  .route({
    method: 'GET',
    path: '/Charts/RowNameFormatTypes',
    tags: ['Charts/RowNameFormatTypes'],
    summary: 'RowNameFormatTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the RowNameFormatTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
    successDescription: 'Success',
  })
  .output(v.array(ChartRowNameFormatTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowNameFormatTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Charts/RowNameFormatTypes/TypeId/{type_id}',
    tags: ['Charts/RowNameFormatTypes'],
    summary: 'RowNameFormatTypes: Get By Type Id',
    description:
      'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      type_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ChartRowNameFormatTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowNameFormatTypesId = os
  .route({
    method: 'GET',
    path: '/Charts/RowNameFormatTypes/{id}',
    tags: ['Charts/RowNameFormatTypes'],
    summary: 'RowNameFormatTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a RowNameFormatTypes object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(ChartRowNameFormatTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsRowsId = os
  .route({
    method: 'GET',
    path: '/Charts/Rows/{id}',
    tags: ['Charts/Rows'],
    summary: 'Rows: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Rows object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ChartRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsSvgId = os
  .route({
    method: 'GET',
    path: '/Charts/Svg/{id}',
    tags: ['Charts'],
    summary: 'Charts: Get Svg file',
    description:
      'This endpoint is helpful for rending this Chart as an svg or image object that can then be rendered in a story, dashboard or website.',
    successDescription: 'Returns an svg formatted-image of this object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      use_cache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartsId = os
  .route({
    method: 'GET',
    path: '/Charts/{id}',
    tags: ['Charts'],
    summary: 'Charts: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Charts object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('An Id of the respository DTO elemennt'),
      ),
    }),
  )
  .output(ChartChartsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
