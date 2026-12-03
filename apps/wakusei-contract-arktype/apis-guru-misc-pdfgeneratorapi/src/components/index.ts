import { type } from 'arktype'

export const DataSchema = type({ 'id?': 'number.integer', 'name?': 'string' })

export type DataSchema = typeof DataSchema.infer

export const BatchDataSchema = type(
  type({ 'data?': DataSchema, 'template?': type('number.integer').describe('Template id') }),
).array()

export type BatchDataSchema = typeof BatchDataSchema.infer

export const ComponentSchema = type({
  'cls?': type
    .enumerated(
      'labelComponent',
      'numberComponent',
      'textComponent',
      'imageComponent',
      'dateComponent',
      'hlineComponent',
      'vlineComponent',
      'tableComponent',
      'compositeComponent',
      'barcodeComponent',
      'qrcodeComponent',
      'chartComponent',
      'rectangleComponent',
      'headerComponent',
      'footerComponent',
      'checkboxComponent',
      'radioComponent',
    )
    .describe('Defines component class/type'),
  'dataIndex?': type('string').describe(
    'Defines data field for Table and Container components which are used to iterate over list of items',
  ),
  'height?': type('number').describe('Height in units'),
  'id?': type('string').describe('Component id'),
  'left?': type('number').describe('Position from the page left in units'),
  'top?': type('number').describe('Position from the page top in units'),
  'value?': type('string').describe('Component value'),
  'width?': type('number').describe('Width in units'),
  'zindex?': type('number.integer').describe(
    'Defines the rendering order on page. Components with smaller zindex are rendered before',
  ),
}).describe('Template component definition')

export type ComponentSchema = typeof ComponentSchema.infer

export const TemplateSchema = type({
  'id?': type('number.integer').describe('Unique identifier'),
  'modified?': type('string').describe('Timestamp when the template was modified'),
  'name?': type('string').describe('Template name'),
  'owner?': type('boolean').describe('Indicates if the workspace is the owner of the template'),
  'tags?': type('string[]').describe('A list of tags assigned to a template'),
}).describe('Template object')

export type TemplateSchema = typeof TemplateSchema.infer

export const TemplateDefinitionSchema = type({
  'dataSettings?': type({
    'filterBy?': type(type({})).array(),
    'sortBy?': type(type({})).array(),
  }).describe('Defines filter and sort option for root data set.'),
  'editor?': type({ 'heightMultiplier?': 'number' }).describe(
    'Configuration preferences for the editor',
  ),
  'id?': type('number.integer').describe('Unique identifier'),
  'isDraft?': type('boolean').describe('Indicates if the template is a draft or published.'),
  'layout?': type({
    'emptyLabels?': type('number.integer').describe(
      'Defines how many pages or labels should be empty',
    ),
    'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
    'height?': type('number').describe('Page height in units'),
    'margins?': type({
      'bottom?': 'number',
      'left?': 'number',
      'right?': 'number',
      'top?': 'number',
    }).describe('Page margins in units'),
    'orientation?': type("'portrait' | 'landscape'").describe('Page orientation'),
    'repeatLayout?': type(
      type({
        'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
        'height?': type('number').describe('Page height in units'),
        'width?': type('number').describe('Page width in units'),
      }),
    )
      .or('null')
      .describe('Defines page size if layout is repeated on the page e.g sheet labels'),
    'rotation?': type('0 | 90 | 180 | 270').describe('Page rotation in degrees'),
    'unit?': type("'cm' | 'in'").describe('Measure unit'),
    'width?': type('number').describe('Page width in units'),
  }).describe('Defines template layout (e.g page format, margins).'),
  'name?': type('string').describe('Template name'),
  'pages?': type(
    type({
      'components?': type(ComponentSchema).array(),
      'height?': type('number').describe('Page height in units'),
      'margins?': type({
        'bottom?': type('number').describe('Page or label margin from bottom'),
        'right?': type('number').describe('Page or label margin from right'),
      }),
      'width?': type('number').describe('Page width in units'),
    }),
  )
    .array()
    .describe('Defines page or label size, margins and components on page or label'),
  'tags?': type('string[]').describe('A list of tags assigned to a template'),
})

export type TemplateDefinitionSchema = typeof TemplateDefinitionSchema.infer

export const TemplateDefinitionNewSchema = type({
  'isDraft?': type('boolean').describe('Indicates if the template is a draft or published.'),
  'layout?': type({
    'emptyLabels?': type('number.integer').describe(
      'Defines how many pages or labels should be empty',
    ),
    'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
    'height?': type('number').describe('Page height in units'),
    'margins?': type({
      'bottom?': 'number',
      'left?': 'number',
      'right?': 'number',
      'top?': 'number',
    }).describe('Page margins in units'),
    'orientation?': type("'portrait' | 'landscape'").describe('Page orientation'),
    'repeatLayout?': type(
      type({
        'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
        'height?': type('number').describe('Page height in units'),
        'width?': type('number').describe('Page width in units'),
      }),
    )
      .or('null')
      .describe('Defines page size if layout is repeated on the page e.g sheet labels'),
    'rotaion?': type('0 | 90 | 180 | 270').describe('Page rotation in degrees'),
    'unit?': type("'cm' | 'in'").describe('Measure unit'),
    'width?': type('number').describe('Page width in units'),
  }).describe('Defines template layout (e.g page format, margins).'),
  name: type('string').describe('Template name'),
  'pages?': type(
    type({
      'components?': type(ComponentSchema).array(),
      'height?': type('number').describe('Page height in units'),
      'margins?': type({
        'bottom?': type('number').describe('Page or label margin from bottom'),
        'right?': type('number').describe('Page or label margin from right'),
      }),
      'width?': type('number').describe('Page width in units'),
    }),
  )
    .array()
    .describe('Defines page or label size, margins and components on page or label'),
  'tags?': type('string[]').describe('A list of tags assigned to a template'),
}).describe('Template configuration')

export type TemplateDefinitionNewSchema = typeof TemplateDefinitionNewSchema.infer

export const WorkspaceSchema = type({
  'created_at?': 'string',
  'id?': type('number.integer').describe('Internal workspace id'),
  'identifier?': type('string').describe(
    'The unique workspace idenfitifer specified by your application',
  ),
  'is_master_workspace?': type('boolean').describe('True if a master workspace'),
})

export type WorkspaceSchema = typeof WorkspaceSchema.infer
