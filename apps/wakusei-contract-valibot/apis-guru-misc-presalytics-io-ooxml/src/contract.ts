import { oc } from '@orpc/contract'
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
  DocumentSchema,
  DocumentTypeSchema,
  OoxmlDTOSchema,
  SharedColorTransformationAttributesSchema,
  SharedColorTransformationsSchema,
  SharedColorTypesSchema,
  SharedDashTypesSchema,
  SharedEffectAttributesSchema,
  SharedEffectTypesSchema,
  SharedEffectsSchema,
  SharedFillMapSchema,
  SharedFillTypesSchema,
  SharedGradientFillsSchema,
  SharedGradientStopsSchema,
  SharedImageFillsSchema,
  SharedLineEndSizesSchema,
  SharedLineEndTypesSchema,
  SharedLinesSchema,
  SharedParagraphSchema,
  SharedPicturesDetailsSchema,
  SharedPicturesSchema,
  SharedSolidFillsSchema,
  SharedTextContainerSchema,
  SharedTextSchema,
  SlideColorMapsSchema,
  SlideConnectorDetailsSchema,
  SlideConnectorSchema,
  SlideGraphicTypesSchema,
  SlideGraphicsSchema,
  SlideGroupElementTypesSchema,
  SlideGroupElementsSchema,
  SlideGroupsDetailsSchema,
  SlideGroupsSchema,
  SlideShapeTreesDetailsSchema,
  SlideShapeTreesSchema,
  SlideShapesDetailsSchema,
  SlideShapesSchema,
  SlideSlideMastersSchema,
  SlideSlidesDetailsSchema,
  SlideSlidesSchema,
  SlideSmartArtsDetailsSchema,
  SlideSmartArtsSchema,
  TableBordersSchema,
  TableCellsSchema,
  TableColumnsSchema,
  TableRowsSchema,
  TableTableDataDTOSchema,
  TableTablesDetailsSchema,
  TableTablesSchema,
  ThemeBackgroundFillsSchema,
  ThemeColorsSchema,
  ThemeCustomColorsSchema,
  ThemeEffectMapSchema,
  ThemeFillsSchema,
  ThemeFontsSchema,
  ThemeIntensitySchema,
  ThemeLineMapSchema,
  ThemeThemesDetailsSchema,
  ThemeThemesSchema,
} from './components'

export const contract = {
  getChartsAxesId: oc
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
    .output(ChartAxesSchema),
  getChartsAxisDataTypes: oc
    .route({
      method: 'GET',
      path: '/Charts/AxisDataTypes',
      tags: ['Charts/AxisDataTypes'],
      summary: 'AxisDataTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the AxisDataTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      successDescription: 'Success',
    })
    .output(v.array(ChartAxisDataTypesSchema)),
  getChartsAxisDataTypesTypeIdTypeId: oc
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
    .output(ChartAxisDataTypesSchema),
  getChartsAxisDataTypesId: oc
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
    .output(ChartAxisDataTypesSchema),
  getChartsChartDataId: oc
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
    .output(ChartChartDataSchema),
  getChartsChartUpdateId: oc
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
    .output(ChartChartDataDTOSchema),
  putChartsChartUpdateId: oc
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
    ),
  getChartsChildObjectsId: oc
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
    .output(v.array(ChildObjectsSchema)),
  getChartsColumnCollectionsId: oc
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
    .output(ChartColumnCollectionsSchema),
  getChartsColumnsId: oc
    .route({
      method: 'GET',
      path: '/Charts/Columns/{id}',
      tags: ['Charts/Columns'],
      summary: 'Columns: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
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
    .output(ChartColumnsSchema),
  getChartsDataPointsId: oc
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
    .output(ChartDataPointsSchema),
  getChartsDetailsId: oc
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
    .output(ChartChartsDetailsSchema),
  getChartsOpenOfficeXmlId: oc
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
    .output(OoxmlDTOSchema),
  putChartsOpenOfficeXmlId: oc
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
    ),
  getChartsPlotType: oc
    .route({
      method: 'GET',
      path: '/Charts/PlotType',
      tags: ['Charts/PlotType'],
      summary: 'PlotType: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the PlotType type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      successDescription: 'Success',
    })
    .output(v.array(ChartPlotTypeSchema)),
  getChartsPlotTypeTypeIdTypeId: oc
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
    .output(ChartPlotTypeSchema),
  getChartsPlotTypeId: oc
    .route({
      method: 'GET',
      path: '/Charts/PlotType/{id}',
      tags: ['Charts/PlotType'],
      summary: 'PlotType: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a PlotType object by its primary key (id)',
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
    .output(ChartPlotTypeSchema),
  getChartsRowCol: oc
    .route({
      method: 'GET',
      path: '/Charts/RowCol',
      tags: ['Charts/RowCol'],
      summary: 'RowCol: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the RowCol type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      successDescription: 'Success',
    })
    .output(v.array(ChartRowColSchema)),
  getChartsRowColTypeIdTypeId: oc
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
    .output(ChartRowColSchema),
  getChartsRowColId: oc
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
    .output(ChartRowColSchema),
  getChartsRowCollectionsId: oc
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
    .output(ChartRowCollectionsSchema),
  getChartsRowNameFormatTypes: oc
    .route({
      method: 'GET',
      path: '/Charts/RowNameFormatTypes',
      tags: ['Charts/RowNameFormatTypes'],
      summary: 'RowNameFormatTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the RowNameFormatTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      successDescription: 'Success',
    })
    .output(v.array(ChartRowNameFormatTypesSchema)),
  getChartsRowNameFormatTypesTypeIdTypeId: oc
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
    .output(ChartRowNameFormatTypesSchema),
  getChartsRowNameFormatTypesId: oc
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
    .output(ChartRowNameFormatTypesSchema),
  getChartsRowsId: oc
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
    .output(ChartRowsSchema),
  getChartsSvgId: oc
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
    ),
  getChartsId: oc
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
    .output(ChartChartsSchema),
  getConnectionShapesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/ConnectionShapes/ChildObjects/{id}',
      tags: ['ConnectionShapes'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getConnectionShapesDetailsId: oc
    .route({
      method: 'GET',
      path: '/ConnectionShapes/Details/{id}',
      tags: ['ConnectionShapes'],
      summary: 'Slides: Get Details',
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
    .output(SlideConnectorDetailsSchema),
  getConnectionShapesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/ConnectionShapes/OpenOfficeXml/{id}',
      tags: ['ConnectionShapes'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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
    .output(OoxmlDTOSchema),
  putConnectionShapesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/ConnectionShapes/OpenOfficeXml/{id}',
      tags: ['ConnectionShapes'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getConnectionShapesSvgId: oc
    .route({
      method: 'GET',
      path: '/ConnectionShapes/Svg/{id}',
      tags: ['ConnectionShapes'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getConnectionShapesId: oc
    .route({
      method: 'GET',
      path: '/ConnectionShapes/{id}',
      tags: ['ConnectionShapes'],
      summary: 'ConnectionShapes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ConnectionShapes object by its primary key (id)',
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
    .output(SlideConnectorSchema),
  postDocuments: oc
    .route({
      method: 'POST',
      path: '/Documents',
      tags: ['Documents'],
      summary: 'Documents: Upload',
      description:
        'Upload an OpenOfficeXml document (e.g., .xlsx, .pptx) for processing by the API.',
      successDescription: 'Success',
    })
    .output(v.array(DocumentSchema)),
  getDocumentsChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Documents/ChildObjects/{id}',
      tags: ['Documents'],
      summary: 'DocumentsController: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this DocumentsController and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  postDocumentsCloneId: oc
    .route({
      method: 'POST',
      path: '/Documents/Clone/{id}',
      tags: ['Documents'],
      summary: 'Documents: Clone an existing Ooxml Document to new Parent Story',
      description: 'Clone A Document that has already been uploaded to a new Story',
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
          v.description('the Source document Id'),
        ),
        storyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema),
  getDocumentsDocumentType: oc
    .route({
      method: 'GET',
      path: '/Documents/DocumentType',
      tags: ['Documents/DocumentType'],
      summary: 'DocumentType: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the DocumentType type. Use the Id from oneof the returned elements on to make changes to elements in the Documents object space.',
      successDescription: 'Success',
    })
    .output(v.array(DocumentTypeSchema)),
  getDocumentsDocumentTypeTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Documents/DocumentType/TypeId/{type_id}',
      tags: ['Documents/DocumentType'],
      summary: 'DocumentType: Get By Type Id',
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
    .output(DocumentTypeSchema),
  getDocumentsDocumentTypeId: oc
    .route({
      method: 'GET',
      path: '/Documents/DocumentType/{id}',
      tags: ['Documents/DocumentType'],
      summary: 'DocumentType: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a DocumentType object by its primary key (id)',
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
    .output(DocumentTypeSchema),
  getDocumentsDownloadId: oc
    .route({
      method: 'GET',
      path: '/Documents/Download/{id}',
      tags: ['Documents'],
      summary: 'Documents: Download',
      description: 'Download the into a bytestream for client-side processing.',
      successDescription: 'Returns an updated version of the OpenOffice Xml file',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        orginal: v.optional(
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
    ),
  getDocumentsId: oc
    .route({
      method: 'GET',
      path: '/Documents/{id}',
      tags: ['Documents'],
      summary: 'Documents: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Documents object by its primary key (id)',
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
    .output(DocumentSchema),
  deleteDocumentsId: oc
    .route({
      method: 'DELETE',
      path: '/Documents/{id}',
      tags: ['Documents'],
      summary: 'Documents: Delete by Id',
      description:
        'Permantly delete a document from the Ooxml Automation API. Note that is does not make changes to the related Presalytics APIs.\r\nPlease use the delete endpoint in the story API to ensure that stories are not left with orphaned references to the Ooxml Automation API.',
      successStatus: 204,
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
    ),
  getGroupsChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Groups/ChildObjects/{id}',
      tags: ['Groups'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getGroupsDetailsId: oc
    .route({
      method: 'GET',
      path: '/Groups/Details/{id}',
      tags: ['Groups'],
      summary: 'Slides: Get Details',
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
    .output(SlideGroupsDetailsSchema),
  getGroupsOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/Groups/OpenOfficeXml/{id}',
      tags: ['Groups'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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
    .output(OoxmlDTOSchema),
  putGroupsOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/Groups/OpenOfficeXml/{id}',
      tags: ['Groups'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getGroupsSvgId: oc
    .route({
      method: 'GET',
      path: '/Groups/Svg/{id}',
      tags: ['Groups'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getGroupsId: oc
    .route({
      method: 'GET',
      path: '/Groups/{id}',
      tags: ['Groups'],
      summary: 'Groups: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Groups object by its primary key (id)',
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
    .output(SlideGroupsSchema),
  getImagesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Images/ChildObjects/{id}',
      tags: ['Images'],
      summary: 'Shared: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Shared and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getImagesDetailsId: oc
    .route({
      method: 'GET',
      path: '/Images/Details/{id}',
      tags: ['Images'],
      summary: 'Shared: Get Details',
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
    .output(SharedPicturesDetailsSchema),
  putImagesGetImageId: oc
    .route({
      method: 'PUT',
      path: '/Images/GetImage/{Id}',
      tags: ['Images'],
      summary: 'Image: Download Image',
      description: 'Download Images extracted from Ooxml Documents',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Image Id'),
        ),
      }),
    ),
  getImagesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/Images/OpenOfficeXml/{id}',
      tags: ['Images'],
      summary: 'Shared: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Shared object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Shared objects.',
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
    .output(OoxmlDTOSchema),
  putImagesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/Images/OpenOfficeXml/{id}',
      tags: ['Images'],
      summary: 'Shared: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Shared object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Shared objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getImagesSvgId: oc
    .route({
      method: 'GET',
      path: '/Images/Svg/{id}',
      tags: ['Images'],
      summary: 'Shared: Get Svg file',
      description:
        'This endpoint is helpful for rending this Shared as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getImagesId: oc
    .route({
      method: 'GET',
      path: '/Images/{id}',
      tags: ['Images'],
      summary: 'Images: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Images object by its primary key (id)',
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
    .output(SharedPicturesSchema),
  getShapeTreesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/ShapeTrees/ChildObjects/{id}',
      tags: ['ShapeTrees'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getShapeTreesDetailsId: oc
    .route({
      method: 'GET',
      path: '/ShapeTrees/Details/{id}',
      tags: ['ShapeTrees'],
      summary: 'Slides: Get Details',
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
    .output(SlideShapeTreesDetailsSchema),
  getShapeTreesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/ShapeTrees/OpenOfficeXml/{id}',
      tags: ['ShapeTrees'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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
    .output(OoxmlDTOSchema),
  putShapeTreesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/ShapeTrees/OpenOfficeXml/{id}',
      tags: ['ShapeTrees'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getShapeTreesSvgId: oc
    .route({
      method: 'GET',
      path: '/ShapeTrees/Svg/{id}',
      tags: ['ShapeTrees'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getShapeTreesId: oc
    .route({
      method: 'GET',
      path: '/ShapeTrees/{id}',
      tags: ['ShapeTrees'],
      summary: 'ShapeTrees: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ShapeTrees object by its primary key (id)',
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
    .output(SlideShapeTreesSchema),
  getShapesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Shapes/ChildObjects/{id}',
      tags: ['Shapes'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getShapesDetailsId: oc
    .route({
      method: 'GET',
      path: '/Shapes/Details/{id}',
      tags: ['Shapes'],
      summary: 'Slides: Get Details',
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
    .output(SlideShapesDetailsSchema),
  getShapesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/Shapes/OpenOfficeXml/{id}',
      tags: ['Shapes'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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
    .output(OoxmlDTOSchema),
  putShapesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/Shapes/OpenOfficeXml/{id}',
      tags: ['Shapes'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getShapesSvgId: oc
    .route({
      method: 'GET',
      path: '/Shapes/Svg/{id}',
      tags: ['Shapes'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getShapesId: oc
    .route({
      method: 'GET',
      path: '/Shapes/{id}',
      tags: ['Shapes'],
      summary: 'Shapes: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Shapes object by its primary key (id)',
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
    .output(SlideShapesSchema),
  getSharedColorTransformationAttributesId: oc
    .route({
      method: 'GET',
      path: '/Shared/ColorTransformationAttributes/{id}',
      tags: ['Shared/ColorTransformationAttributes'],
      summary: 'ColorTransformationAttributes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorTransformationAttributes object by its primary key (id)',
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
    .output(SharedColorTransformationAttributesSchema),
  getSharedColorTransformationsId: oc
    .route({
      method: 'GET',
      path: '/Shared/ColorTransformations/{id}',
      tags: ['Shared/ColorTransformations'],
      summary: 'ColorTransformations: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorTransformations object by its primary key (id)',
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
    .output(SharedColorTransformationsSchema),
  getSharedColorTypes: oc
    .route({
      method: 'GET',
      path: '/Shared/ColorTypes',
      tags: ['Shared/ColorTypes'],
      summary: 'ColorTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the ColorTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      successDescription: 'Success',
    })
    .output(v.array(SharedColorTypesSchema)),
  getSharedColorTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Shared/ColorTypes/TypeId/{type_id}',
      tags: ['Shared/ColorTypes'],
      summary: 'ColorTypes: Get By Type Id',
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
    .output(SharedColorTypesSchema),
  getSharedColorTypesId: oc
    .route({
      method: 'GET',
      path: '/Shared/ColorTypes/{id}',
      tags: ['Shared/ColorTypes'],
      summary: 'ColorTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorTypes object by its primary key (id)',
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
    .output(SharedColorTypesSchema),
  getSharedDashTypes: oc
    .route({
      method: 'GET',
      path: '/Shared/DashTypes',
      tags: ['Shared/DashTypes'],
      summary: 'DashTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the DashTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      successDescription: 'Success',
    })
    .output(v.array(SharedDashTypesSchema)),
  getSharedDashTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Shared/DashTypes/TypeId/{type_id}',
      tags: ['Shared/DashTypes'],
      summary: 'DashTypes: Get By Type Id',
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
    .output(SharedDashTypesSchema),
  getSharedDashTypesId: oc
    .route({
      method: 'GET',
      path: '/Shared/DashTypes/{id}',
      tags: ['Shared/DashTypes'],
      summary: 'DashTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a DashTypes object by its primary key (id)',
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
    .output(SharedDashTypesSchema),
  getSharedEffectAttributesId: oc
    .route({
      method: 'GET',
      path: '/Shared/EffectAttributes/{id}',
      tags: ['Shared/EffectAttributes'],
      summary: 'EffectAttributes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a EffectAttributes object by its primary key (id)',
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
    .output(SharedEffectAttributesSchema),
  getSharedEffectTypes: oc
    .route({
      method: 'GET',
      path: '/Shared/EffectTypes',
      tags: ['Shared/EffectTypes'],
      summary: 'EffectTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the EffectTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      successDescription: 'Success',
    })
    .output(v.array(SharedEffectTypesSchema)),
  getSharedEffectTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Shared/EffectTypes/TypeId/{type_id}',
      tags: ['Shared/EffectTypes'],
      summary: 'EffectTypes: Get By Type Id',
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
    .output(SharedEffectTypesSchema),
  getSharedEffectTypesId: oc
    .route({
      method: 'GET',
      path: '/Shared/EffectTypes/{id}',
      tags: ['Shared/EffectTypes'],
      summary: 'EffectTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a EffectTypes object by its primary key (id)',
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
    .output(SharedEffectTypesSchema),
  getSharedEffectsId: oc
    .route({
      method: 'GET',
      path: '/Shared/Effects/{id}',
      tags: ['Shared/Effects'],
      summary: 'Effects: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Effects object by its primary key (id)',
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
    .output(SharedEffectsSchema),
  getSharedFillMapId: oc
    .route({
      method: 'GET',
      path: '/Shared/FillMap/{id}',
      tags: ['Shared/FillMap'],
      summary: 'FillMap: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a FillMap object by its primary key (id)',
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
    .output(SharedFillMapSchema),
  getSharedFillTypes: oc
    .route({
      method: 'GET',
      path: '/Shared/FillTypes',
      tags: ['Shared/FillTypes'],
      summary: 'FillTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the FillTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      successDescription: 'Success',
    })
    .output(v.array(SharedFillTypesSchema)),
  getSharedFillTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Shared/FillTypes/TypeId/{type_id}',
      tags: ['Shared/FillTypes'],
      summary: 'FillTypes: Get By Type Id',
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
    .output(SharedFillTypesSchema),
  getSharedFillTypesId: oc
    .route({
      method: 'GET',
      path: '/Shared/FillTypes/{id}',
      tags: ['Shared/FillTypes'],
      summary: 'FillTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a FillTypes object by its primary key (id)',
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
    .output(SharedFillTypesSchema),
  getSharedGradientFillsId: oc
    .route({
      method: 'GET',
      path: '/Shared/GradientFills/{id}',
      tags: ['Shared/GradientFills'],
      summary: 'GradientFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GradientFills object by its primary key (id)',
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
    .output(SharedGradientFillsSchema),
  getSharedGradientStopsId: oc
    .route({
      method: 'GET',
      path: '/Shared/GradientStops/{id}',
      tags: ['Shared/GradientStops'],
      summary: 'GradientStops: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GradientStops object by its primary key (id)',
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
    .output(SharedGradientStopsSchema),
  getSharedImageFillsId: oc
    .route({
      method: 'GET',
      path: '/Shared/ImageFills/{id}',
      tags: ['Shared/ImageFills'],
      summary: 'ImageFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ImageFills object by its primary key (id)',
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
    .output(SharedImageFillsSchema),
  getSharedLineEndSizes: oc
    .route({
      method: 'GET',
      path: '/Shared/LineEndSizes',
      tags: ['Shared/LineEndSizes'],
      summary: 'LineEndSizes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the LineEndSizes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      successDescription: 'Success',
    })
    .output(v.array(SharedLineEndSizesSchema)),
  getSharedLineEndSizesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Shared/LineEndSizes/TypeId/{type_id}',
      tags: ['Shared/LineEndSizes'],
      summary: 'LineEndSizes: Get By Type Id',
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
    .output(SharedLineEndSizesSchema),
  getSharedLineEndSizesId: oc
    .route({
      method: 'GET',
      path: '/Shared/LineEndSizes/{id}',
      tags: ['Shared/LineEndSizes'],
      summary: 'LineEndSizes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a LineEndSizes object by its primary key (id)',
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
    .output(SharedLineEndSizesSchema),
  getSharedLineEndTypes: oc
    .route({
      method: 'GET',
      path: '/Shared/LineEndTypes',
      tags: ['Shared/LineEndTypes'],
      summary: 'LineEndTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the LineEndTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      successDescription: 'Success',
    })
    .output(v.array(SharedLineEndTypesSchema)),
  getSharedLineEndTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Shared/LineEndTypes/TypeId/{type_id}',
      tags: ['Shared/LineEndTypes'],
      summary: 'LineEndTypes: Get By Type Id',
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
    .output(SharedLineEndTypesSchema),
  getSharedLineEndTypesId: oc
    .route({
      method: 'GET',
      path: '/Shared/LineEndTypes/{id}',
      tags: ['Shared/LineEndTypes'],
      summary: 'LineEndTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a LineEndTypes object by its primary key (id)',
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
    .output(SharedLineEndTypesSchema),
  getSharedLinesId: oc
    .route({
      method: 'GET',
      path: '/Shared/Lines/{id}',
      tags: ['Shared/Lines'],
      summary: 'Lines: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Lines object by its primary key (id)',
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
    .output(SharedLinesSchema),
  getSharedParagraphId: oc
    .route({
      method: 'GET',
      path: '/Shared/Paragraph/{id}',
      tags: ['Shared/Paragraph'],
      summary: 'Paragraph: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Paragraph object by its primary key (id)',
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
    .output(SharedParagraphSchema),
  getSharedSolidFillsId: oc
    .route({
      method: 'GET',
      path: '/Shared/SolidFills/{id}',
      tags: ['Shared/SolidFills'],
      summary: 'SolidFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a SolidFills object by its primary key (id)',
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
    .output(SharedSolidFillsSchema),
  getSharedTextId: oc
    .route({
      method: 'GET',
      path: '/Shared/Text/{id}',
      tags: ['Shared/Text'],
      summary: 'Text: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Text object by its primary key (id)',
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
    .output(SharedTextSchema),
  getSharedTextContainerId: oc
    .route({
      method: 'GET',
      path: '/Shared/TextContainer/{id}',
      tags: ['Shared/TextContainer'],
      summary: 'TextContainer: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a TextContainer object by its primary key (id)',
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
    .output(SharedTextContainerSchema),
  getSlidesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Slides/ChildObjects/{id}',
      tags: ['Slides'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getSlidesColorMapsId: oc
    .route({
      method: 'GET',
      path: '/Slides/ColorMaps/{id}',
      tags: ['Slides/ColorMaps'],
      summary: 'ColorMaps: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorMaps object by its primary key (id)',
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
    .output(SlideColorMapsSchema),
  getSlidesDetailsId: oc
    .route({
      method: 'GET',
      path: '/Slides/Details/{id}',
      tags: ['Slides'],
      summary: 'Slides: Get Details',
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
    .output(SlideSlidesDetailsSchema),
  getSlidesGraphicTypes: oc
    .route({
      method: 'GET',
      path: '/Slides/GraphicTypes',
      tags: ['Slides/GraphicTypes'],
      summary: 'GraphicTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the GraphicTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Slides object space.',
      successDescription: 'Success',
    })
    .output(v.array(SlideGraphicTypesSchema)),
  getSlidesGraphicTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Slides/GraphicTypes/TypeId/{type_id}',
      tags: ['Slides/GraphicTypes'],
      summary: 'GraphicTypes: Get By Type Id',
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
    .output(SlideGraphicTypesSchema),
  getSlidesGraphicTypesId: oc
    .route({
      method: 'GET',
      path: '/Slides/GraphicTypes/{id}',
      tags: ['Slides/GraphicTypes'],
      summary: 'GraphicTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GraphicTypes object by its primary key (id)',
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
    .output(SlideGraphicTypesSchema),
  getSlidesGraphicsId: oc
    .route({
      method: 'GET',
      path: '/Slides/Graphics/{id}',
      tags: ['Slides/Graphics'],
      summary: 'Graphics: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Graphics object by its primary key (id)',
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
    .output(SlideGraphicsSchema),
  getSlidesGroupElementTypes: oc
    .route({
      method: 'GET',
      path: '/Slides/GroupElementTypes',
      tags: ['Slides/GroupElementTypes'],
      summary: 'GroupElementTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the GroupElementTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Slides object space.',
      successDescription: 'Success',
    })
    .output(v.array(SlideGroupElementTypesSchema)),
  getSlidesGroupElementTypesTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Slides/GroupElementTypes/TypeId/{type_id}',
      tags: ['Slides/GroupElementTypes'],
      summary: 'GroupElementTypes: Get By Type Id',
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
    .output(SlideGroupElementTypesSchema),
  getSlidesGroupElementTypesId: oc
    .route({
      method: 'GET',
      path: '/Slides/GroupElementTypes/{id}',
      tags: ['Slides/GroupElementTypes'],
      summary: 'GroupElementTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GroupElementTypes object by its primary key (id)',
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
    .output(SlideGroupElementTypesSchema),
  getSlidesGroupElementsId: oc
    .route({
      method: 'GET',
      path: '/Slides/GroupElements/{id}',
      tags: ['Slides/GroupElements'],
      summary: 'GroupElements: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GroupElements object by its primary key (id)',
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
    .output(SlideGroupElementsSchema),
  getSlidesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/Slides/OpenOfficeXml/{id}',
      tags: ['Slides'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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
    .output(OoxmlDTOSchema),
  putSlidesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/Slides/OpenOfficeXml/{id}',
      tags: ['Slides'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getSlidesSlideMastersId: oc
    .route({
      method: 'GET',
      path: '/Slides/SlideMasters/{id}',
      tags: ['Slides/SlideMasters'],
      summary: 'SlideMasters: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a SlideMasters object by its primary key (id)',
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
    .output(SlideSlideMastersSchema),
  getSlidesSvgId: oc
    .route({
      method: 'GET',
      path: '/Slides/Svg/{id}',
      tags: ['Slides'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getSlidesId: oc
    .route({
      method: 'GET',
      path: '/Slides/{id}',
      tags: ['Slides'],
      summary: 'Slides: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Slides object by its primary key (id)',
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
    .output(SlideSlidesSchema),
  getSmartArtsChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/SmartArts/ChildObjects/{id}',
      tags: ['SmartArts'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getSmartArtsDetailsId: oc
    .route({
      method: 'GET',
      path: '/SmartArts/Details/{id}',
      tags: ['SmartArts'],
      summary: 'Slides: Get Details',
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
    .output(SlideSmartArtsDetailsSchema),
  getSmartArtsOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/SmartArts/OpenOfficeXml/{id}',
      tags: ['SmartArts'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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
    .output(OoxmlDTOSchema),
  putSmartArtsOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/SmartArts/OpenOfficeXml/{id}',
      tags: ['SmartArts'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getSmartArtsSvgId: oc
    .route({
      method: 'GET',
      path: '/SmartArts/Svg/{id}',
      tags: ['SmartArts'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getSmartArtsId: oc
    .route({
      method: 'GET',
      path: '/SmartArts/{id}',
      tags: ['SmartArts'],
      summary: 'SmartArts: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a SmartArts object by its primary key (id)',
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
    .output(SlideSmartArtsSchema),
  getTablesBordersId: oc
    .route({
      method: 'GET',
      path: '/Tables/Borders/{id}',
      tags: ['Tables/Borders'],
      summary: 'Borders: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Borders object by its primary key (id)',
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
    .output(TableBordersSchema),
  getTablesCellsId: oc
    .route({
      method: 'GET',
      path: '/Tables/Cells/{id}',
      tags: ['Tables/Cells'],
      summary: 'Cells: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Cells object by its primary key (id)',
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
    .output(TableCellsSchema),
  getTablesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Tables/ChildObjects/{id}',
      tags: ['Tables'],
      summary: 'Tables: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Table and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getTablesColumnsId: oc
    .route({
      method: 'GET',
      path: '/Tables/Columns/{id}',
      tags: ['Tables/Columns'],
      summary: 'Columns: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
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
    .output(TableColumnsSchema),
  getTablesDetailsId: oc
    .route({
      method: 'GET',
      path: '/Tables/Details/{id}',
      tags: ['Tables'],
      summary: 'Tables: Get Details',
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
    .output(TableTablesDetailsSchema),
  getTablesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/Tables/OpenOfficeXml/{id}',
      tags: ['Tables'],
      summary: 'Tables: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Table object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Table objects.',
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
    .output(OoxmlDTOSchema),
  putTablesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/Tables/OpenOfficeXml/{id}',
      tags: ['Tables'],
      summary: 'Tables: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Table object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Table objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getTablesRowsId: oc
    .route({
      method: 'GET',
      path: '/Tables/Rows/{id}',
      tags: ['Tables/Rows'],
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
    .output(TableRowsSchema),
  getTablesSvgId: oc
    .route({
      method: 'GET',
      path: '/Tables/Svg/{id}',
      tags: ['Tables'],
      summary: 'Tables: Get Svg file',
      description:
        'This endpoint is helpful for rending this Table as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getTablesTableUpdateId: oc
    .route({
      method: 'GET',
      path: '/Tables/TableUpdate/{id}',
      tags: ['Tables'],
      summary: 'Table: Get Table Data',
      description:
        'Gets a TabletDataDTO object, usually used for downstream updates to table content',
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
    .output(TableTableDataDTOSchema),
  putTablesTableUpdateId: oc
    .route({
      method: 'PUT',
      path: '/Tables/TableUpdate/{id}',
      tags: ['Tables'],
      summary: 'Tables: Update Table Data',
      description:
        'Simplifies table update by allowing users to supply strings to table cells  via TableDataDTO',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        tableData: v.optional(v.nullable(v.array(v.array(v.string())))),
        tableId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  getTablesId: oc
    .route({
      method: 'GET',
      path: '/Tables/{id}',
      tags: ['Tables'],
      summary: 'Tables: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Tables object by its primary key (id)',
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
    .output(TableTablesSchema),
  getThemesBackgroundFillsId: oc
    .route({
      method: 'GET',
      path: '/Themes/BackgroundFills/{id}',
      tags: ['Themes/BackgroundFills'],
      summary: 'BackgroundFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a BackgroundFills object by its primary key (id)',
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
    .output(ThemeBackgroundFillsSchema),
  getThemesChildObjectsId: oc
    .route({
      method: 'GET',
      path: '/Themes/ChildObjects/{id}',
      tags: ['Themes'],
      summary: 'Theme: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Theme and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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
    .output(v.array(ChildObjectsSchema)),
  getThemesColorsId: oc
    .route({
      method: 'GET',
      path: '/Themes/Colors/{id}',
      tags: ['Themes/Colors'],
      summary: 'Colors: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Colors object by its primary key (id)',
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
    .output(ThemeColorsSchema),
  getThemesCustomColorsId: oc
    .route({
      method: 'GET',
      path: '/Themes/CustomColors/{id}',
      tags: ['Themes/CustomColors'],
      summary: 'CustomColors: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a CustomColors object by its primary key (id)',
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
    .output(ThemeCustomColorsSchema),
  getThemesDetailsId: oc
    .route({
      method: 'GET',
      path: '/Themes/Details/{id}',
      tags: ['Themes'],
      summary: 'Theme: Get Details',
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
    .output(ThemeThemesDetailsSchema),
  getThemesEffectMapId: oc
    .route({
      method: 'GET',
      path: '/Themes/EffectMap/{id}',
      tags: ['Themes/EffectMap'],
      summary: 'EffectMap: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a EffectMap object by its primary key (id)',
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
    .output(ThemeEffectMapSchema),
  getThemesFillsId: oc
    .route({
      method: 'GET',
      path: '/Themes/Fills/{id}',
      tags: ['Themes/Fills'],
      summary: 'Fills: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Fills object by its primary key (id)',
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
    .output(ThemeFillsSchema),
  getThemesFontsId: oc
    .route({
      method: 'GET',
      path: '/Themes/Fonts/{id}',
      tags: ['Themes/Fonts'],
      summary: 'Fonts: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Fonts object by its primary key (id)',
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
    .output(ThemeFontsSchema),
  getThemesIntensity: oc
    .route({
      method: 'GET',
      path: '/Themes/Intensity',
      tags: ['Themes/Intensity'],
      summary: 'Intensity: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the Intensity type. Use the Id from oneof the returned elements on to make changes to elements in the Themes object space.',
      successDescription: 'Success',
    })
    .output(v.array(ThemeIntensitySchema)),
  getThemesIntensityTypeIdTypeId: oc
    .route({
      method: 'GET',
      path: '/Themes/Intensity/TypeId/{type_id}',
      tags: ['Themes/Intensity'],
      summary: 'Intensity: Get By Type Id',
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
    .output(ThemeIntensitySchema),
  getThemesIntensityId: oc
    .route({
      method: 'GET',
      path: '/Themes/Intensity/{id}',
      tags: ['Themes/Intensity'],
      summary: 'Intensity: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Intensity object by its primary key (id)',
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
    .output(ThemeIntensitySchema),
  getThemesLineMapId: oc
    .route({
      method: 'GET',
      path: '/Themes/LineMap/{id}',
      tags: ['Themes/LineMap'],
      summary: 'LineMap: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a LineMap object by its primary key (id)',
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
    .output(ThemeLineMapSchema),
  getThemesOpenOfficeXmlId: oc
    .route({
      method: 'GET',
      path: '/Themes/OpenOfficeXml/{id}',
      tags: ['Themes'],
      summary: 'Theme: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Theme object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Theme objects.',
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
    .output(OoxmlDTOSchema),
  putThemesOpenOfficeXmlId: oc
    .route({
      method: 'PUT',
      path: '/Themes/OpenOfficeXml/{id}',
      tags: ['Themes'],
      summary: 'Theme: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Theme object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Theme objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        openOfficeXml: v.optional(v.nullable(v.string())),
        type: v.optional(v.nullable(v.string())),
      }),
    ),
  getThemesSvgId: oc
    .route({
      method: 'GET',
      path: '/Themes/Svg/{id}',
      tags: ['Themes'],
      summary: 'Theme: Get Svg file',
      description:
        'This endpoint is helpful for rending this Theme as an svg or image object that can then be rendered in a story, dashboard or website.',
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
    ),
  getThemesId: oc
    .route({
      method: 'GET',
      path: '/Themes/{id}',
      tags: ['Themes'],
      summary: 'Themes: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Themes object by its primary key (id)',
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
    .output(ThemeThemesSchema),
}
