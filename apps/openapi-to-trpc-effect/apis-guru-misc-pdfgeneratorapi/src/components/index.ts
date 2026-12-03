import { Schema } from 'effect'

export const DataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12312] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sample Data'] })),
})

export type DataSchema = Schema.Schema.Type<typeof DataSchema>

export const BatchDataSchema = Schema.Array(
  Schema.Struct({
    data: Schema.optionalKey(DataSchema),
    template: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Template id',
        jsonSchemaExamples: [52272],
      }),
    ),
  }),
).annotate({
  jsonSchemaExamples: [
    [
      { data: { key: 'value' }, template: 52272 },
      { data: { key2: 'value2' }, template: 52273 },
    ],
  ],
})

export type BatchDataSchema = Schema.Schema.Type<typeof BatchDataSchema>

export const ComponentSchema = Schema.Struct({
  cls: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Defines component class/type',
      jsonSchemaExamples: ['labelComponent'],
    }),
  ),
  dataIndex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines data field for Table and Container components which are used to iterate over list of items',
      jsonSchemaExamples: ['line_items'],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Height in units', jsonSchemaExamples: [1] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Component id',
      jsonSchemaExamples: ['component-12313'],
    }),
  ),
  left: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Position from the page left in units',
      jsonSchemaExamples: [2.5],
    }),
  ),
  top: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Position from the page top in units',
      jsonSchemaExamples: [4.2],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Component value', jsonSchemaExamples: ['${price}'] }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Width in units', jsonSchemaExamples: [3.5] }),
  ),
  zindex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the rendering order on page. Components with smaller zindex are rendered before',
      jsonSchemaExamples: [102],
    }),
  ),
}).annotate({ description: 'Template component definition' })

export type ComponentSchema = Schema.Schema.Type<typeof ComponentSchema>

export const TemplateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier',
      jsonSchemaExamples: [24382],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when the template was modified',
      jsonSchemaExamples: ['2017-10-21 11:49:28'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template name',
      jsonSchemaExamples: ['Invoice template'],
    }),
  ),
  owner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the workspace is the owner of the template',
      jsonSchemaExamples: [true],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags assigned to a template',
      jsonSchemaExamples: [['invoice', 'orders']],
    }),
  ),
}).annotate({ description: 'Template object' })

export type TemplateSchema = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateDefinitionSchema = Schema.Struct({
  dataSettings: Schema.optionalKey(
    Schema.Struct({
      filterBy: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      sortBy: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    }).annotate({ description: 'Defines filter and sort option for root data set.' }),
  ),
  editor: Schema.optionalKey(
    Schema.Struct({
      heightMultiplier: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
    }).annotate({ description: 'Configuration preferences for the editor' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier',
      jsonSchemaExamples: [24382],
    }),
  ),
  isDraft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template is a draft or published.',
      jsonSchemaExamples: [true],
    }),
  ),
  layout: Schema.optionalKey(
    Schema.Struct({
      emptyLabels: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines how many pages or labels should be empty',
          jsonSchemaExamples: [0],
        }),
      ),
      format: Schema.optionalKey(
        Schema.Literals(['A4', 'letter', 'custom']).annotate({
          description: 'Defines template page size',
          jsonSchemaExamples: ['A4'],
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page height in units', jsonSchemaExamples: [29.7] }),
      ),
      margins: Schema.optionalKey(
        Schema.Struct({
          bottom: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          left: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          right: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          top: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
        }).annotate({ description: 'Page margins in units' }),
      ),
      orientation: Schema.optionalKey(
        Schema.Literals(['portrait', 'landscape']).annotate({
          description: 'Page orientation',
          jsonSchemaExamples: ['portrait'],
        }),
      ),
      repeatLayout: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            format: Schema.optionalKey(
              Schema.Literals(['A4', 'letter', 'custom']).annotate({
                description: 'Defines template page size',
                jsonSchemaExamples: ['A4'],
              }),
            ),
            height: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page height in units',
                jsonSchemaExamples: [29.7],
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page width in units',
                jsonSchemaExamples: [21],
              }),
            ),
          }),
        ).annotate({
          description: 'Defines page size if layout is repeated on the page e.g sheet labels',
        }),
      ),
      rotation: Schema.optionalKey(
        Schema.Literals([0, 90, 180, 270]).annotate({
          description: 'Page rotation in degrees',
          jsonSchemaExamples: [0],
        }),
      ),
      unit: Schema.optionalKey(
        Schema.Literals(['cm', 'in']).annotate({
          description: 'Measure unit',
          jsonSchemaExamples: ['cm'],
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
      ),
    }).annotate({ description: 'Defines template layout (e.g page format, margins).' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template name',
      jsonSchemaExamples: ['Invoice template'],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        components: Schema.optionalKey(Schema.Array(ComponentSchema)),
        height: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Page height in units',
            jsonSchemaExamples: [29.7],
          }),
        ),
        margins: Schema.optionalKey(
          Schema.Struct({
            bottom: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from bottom',
                jsonSchemaExamples: [0.5],
              }),
            ),
            right: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from right',
                jsonSchemaExamples: [0.5],
              }),
            ),
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
        ),
      }),
    ).annotate({
      description: 'Defines page or label size, margins and components on page or label',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags assigned to a template',
      jsonSchemaExamples: [['invoice', 'orders']],
    }),
  ),
})

export type TemplateDefinitionSchema = Schema.Schema.Type<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = Schema.Struct({
  isDraft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template is a draft or published.',
      jsonSchemaExamples: [true],
    }),
  ),
  layout: Schema.optionalKey(
    Schema.Struct({
      emptyLabels: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines how many pages or labels should be empty',
          jsonSchemaExamples: [0],
        }),
      ),
      format: Schema.optionalKey(
        Schema.Literals(['A4', 'letter', 'custom']).annotate({
          description: 'Defines template page size',
          jsonSchemaExamples: ['A4'],
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page height in units', jsonSchemaExamples: [29.7] }),
      ),
      margins: Schema.optionalKey(
        Schema.Struct({
          bottom: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          left: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          right: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          top: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
        }).annotate({ description: 'Page margins in units' }),
      ),
      orientation: Schema.optionalKey(
        Schema.Literals(['portrait', 'landscape']).annotate({
          description: 'Page orientation',
          jsonSchemaExamples: ['portrait'],
        }),
      ),
      repeatLayout: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            format: Schema.optionalKey(
              Schema.Literals(['A4', 'letter', 'custom']).annotate({
                description: 'Defines template page size',
                jsonSchemaExamples: ['A4'],
              }),
            ),
            height: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page height in units',
                jsonSchemaExamples: [29.7],
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page width in units',
                jsonSchemaExamples: [21],
              }),
            ),
          }),
        ).annotate({
          description: 'Defines page size if layout is repeated on the page e.g sheet labels',
        }),
      ),
      rotaion: Schema.optionalKey(
        Schema.Literals([0, 90, 180, 270]).annotate({
          description: 'Page rotation in degrees',
          jsonSchemaExamples: [0],
        }),
      ),
      unit: Schema.optionalKey(
        Schema.Literals(['cm', 'in']).annotate({
          description: 'Measure unit',
          jsonSchemaExamples: ['cm'],
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
      ),
    }).annotate({ description: 'Defines template layout (e.g page format, margins).' }),
  ),
  name: Schema.String.annotate({
    description: 'Template name',
    jsonSchemaExamples: ['Invoice template'],
  }),
  pages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        components: Schema.optionalKey(Schema.Array(ComponentSchema)),
        height: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Page height in units',
            jsonSchemaExamples: [29.7],
          }),
        ),
        margins: Schema.optionalKey(
          Schema.Struct({
            bottom: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from bottom',
                jsonSchemaExamples: [0.5],
              }),
            ),
            right: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from right',
                jsonSchemaExamples: [0.5],
              }),
            ),
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
        ),
      }),
    ).annotate({
      description: 'Defines page or label size, margins and components on page or label',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags assigned to a template',
      jsonSchemaExamples: [['invoice', 'orders']],
    }),
  ),
}).annotate({ description: 'Template configuration' })

export type TemplateDefinitionNewSchema = Schema.Schema.Type<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-04-01 12:03:12'] }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Internal workspace id',
      jsonSchemaExamples: [1],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique workspace idenfitifer specified by your application',
      jsonSchemaExamples: ['demo.example@actualreports.com'],
    }),
  ),
  is_master_workspace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if a master workspace',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type WorkspaceSchema = Schema.Schema.Type<typeof WorkspaceSchema>
