import * as z from 'zod'

export const DataSchema = z.object({
  id: z
    .int()
    .meta({ examples: [12312] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Data'] })
    .exactOptional(),
})

export type DataSchema = z.infer<typeof DataSchema>

export const BatchDataSchema = z
  .array(
    z.object({
      data: DataSchema.exactOptional(),
      template: z
        .int()
        .meta({ description: 'Template id', examples: [52272] })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      [
        { data: { key: 'value' }, template: 52272 },
        { data: { key2: 'value2' }, template: 52273 },
      ],
    ],
  })

export type BatchDataSchema = z.infer<typeof BatchDataSchema>

export const ComponentSchema = z
  .object({
    cls: z
      .enum([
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
      ])
      .meta({ description: 'Defines component class/type', examples: ['labelComponent'] })
      .exactOptional(),
    dataIndex: z
      .string()
      .meta({
        description:
          'Defines data field for Table and Container components which are used to iterate over list of items',
        examples: ['line_items'],
      })
      .exactOptional(),
    height: z
      .number()
      .meta({ description: 'Height in units', examples: [1] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Component id', examples: ['component-12313'] })
      .exactOptional(),
    left: z
      .number()
      .meta({ description: 'Position from the page left in units', examples: [2.5] })
      .exactOptional(),
    top: z
      .number()
      .meta({ description: 'Position from the page top in units', examples: [4.2] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Component value', examples: ['${price}'] })
      .exactOptional(),
    width: z
      .number()
      .meta({ description: 'Width in units', examples: [3.5] })
      .exactOptional(),
    zindex: z
      .int()
      .meta({
        description:
          'Defines the rendering order on page. Components with smaller zindex are rendered before',
        examples: [102],
      })
      .exactOptional(),
  })
  .meta({ description: 'Template component definition' })

export type ComponentSchema = z.infer<typeof ComponentSchema>

export const TemplateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier', examples: [24382] })
      .exactOptional(),
    modified: z
      .string()
      .meta({
        description: 'Timestamp when the template was modified',
        examples: ['2017-10-21 11:49:28'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Template name', examples: ['Invoice template'] })
      .exactOptional(),
    owner: z
      .boolean()
      .meta({
        description: 'Indicates if the workspace is the owner of the template',
        examples: [true],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Template object' })

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const TemplateDefinitionSchema = z.object({
  dataSettings: z
    .object({
      filterBy: z.array(z.object({})).exactOptional(),
      sortBy: z.array(z.object({})).exactOptional(),
    })
    .meta({ description: 'Defines filter and sort option for root data set.' })
    .exactOptional(),
  editor: z
    .object({
      heightMultiplier: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
    })
    .meta({ description: 'Configuration preferences for the editor' })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'Unique identifier', examples: [24382] })
    .exactOptional(),
  isDraft: z
    .boolean()
    .meta({ description: 'Indicates if the template is a draft or published.', examples: [true] })
    .exactOptional(),
  layout: z
    .object({
      emptyLabels: z
        .int()
        .meta({ description: 'Defines how many pages or labels should be empty', examples: [0] })
        .exactOptional(),
      format: z
        .enum(['A4', 'letter', 'custom'])
        .meta({ description: 'Defines template page size', examples: ['A4'] })
        .exactOptional(),
      height: z
        .number()
        .meta({ description: 'Page height in units', examples: [29.7] })
        .exactOptional(),
      margins: z
        .object({
          bottom: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
          left: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
          right: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
          top: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
        })
        .meta({ description: 'Page margins in units' })
        .exactOptional(),
      orientation: z
        .enum(['portrait', 'landscape'])
        .meta({ description: 'Page orientation', examples: ['portrait'] })
        .exactOptional(),
      repeatLayout: z
        .object({
          format: z
            .enum(['A4', 'letter', 'custom'])
            .meta({ description: 'Defines template page size', examples: ['A4'] })
            .exactOptional(),
          height: z
            .number()
            .meta({ description: 'Page height in units', examples: [29.7] })
            .exactOptional(),
          width: z
            .number()
            .meta({ description: 'Page width in units', examples: [21] })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description: 'Defines page size if layout is repeated on the page e.g sheet labels',
        })
        .exactOptional(),
      rotation: z
        .union([z.literal(0), z.literal(90), z.literal(180), z.literal(270)])
        .meta({ description: 'Page rotation in degrees', examples: [0] })
        .exactOptional(),
      unit: z
        .enum(['cm', 'in'])
        .meta({ description: 'Measure unit', examples: ['cm'] })
        .exactOptional(),
      width: z
        .number()
        .meta({ description: 'Page width in units', examples: [21] })
        .exactOptional(),
    })
    .meta({ description: 'Defines template layout (e.g page format, margins).' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Template name', examples: ['Invoice template'] })
    .exactOptional(),
  pages: z
    .array(
      z.object({
        components: z.array(ComponentSchema).exactOptional(),
        height: z
          .number()
          .meta({ description: 'Page height in units', examples: [29.7] })
          .exactOptional(),
        margins: z
          .object({
            bottom: z
              .number()
              .meta({ description: 'Page or label margin from bottom', examples: [0.5] })
              .exactOptional(),
            right: z
              .number()
              .meta({ description: 'Page or label margin from right', examples: [0.5] })
              .exactOptional(),
          })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'Page width in units', examples: [21] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Defines page or label size, margins and components on page or label' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'A list of tags assigned to a template',
      examples: [['invoice', 'orders']],
    })
    .exactOptional(),
})

export type TemplateDefinitionSchema = z.infer<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = z
  .object({
    isDraft: z
      .boolean()
      .meta({ description: 'Indicates if the template is a draft or published.', examples: [true] })
      .exactOptional(),
    layout: z
      .object({
        emptyLabels: z
          .int()
          .meta({ description: 'Defines how many pages or labels should be empty', examples: [0] })
          .exactOptional(),
        format: z
          .enum(['A4', 'letter', 'custom'])
          .meta({ description: 'Defines template page size', examples: ['A4'] })
          .exactOptional(),
        height: z
          .number()
          .meta({ description: 'Page height in units', examples: [29.7] })
          .exactOptional(),
        margins: z
          .object({
            bottom: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
            left: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
            right: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
            top: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
          })
          .meta({ description: 'Page margins in units' })
          .exactOptional(),
        orientation: z
          .enum(['portrait', 'landscape'])
          .meta({ description: 'Page orientation', examples: ['portrait'] })
          .exactOptional(),
        repeatLayout: z
          .object({
            format: z
              .enum(['A4', 'letter', 'custom'])
              .meta({ description: 'Defines template page size', examples: ['A4'] })
              .exactOptional(),
            height: z
              .number()
              .meta({ description: 'Page height in units', examples: [29.7] })
              .exactOptional(),
            width: z
              .number()
              .meta({ description: 'Page width in units', examples: [21] })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description: 'Defines page size if layout is repeated on the page e.g sheet labels',
          })
          .exactOptional(),
        rotaion: z
          .union([z.literal(0), z.literal(90), z.literal(180), z.literal(270)])
          .meta({ description: 'Page rotation in degrees', examples: [0] })
          .exactOptional(),
        unit: z
          .enum(['cm', 'in'])
          .meta({ description: 'Measure unit', examples: ['cm'] })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'Page width in units', examples: [21] })
          .exactOptional(),
      })
      .meta({ description: 'Defines template layout (e.g page format, margins).' })
      .exactOptional(),
    name: z.string().meta({ description: 'Template name', examples: ['Invoice template'] }),
    pages: z
      .array(
        z.object({
          components: z.array(ComponentSchema).exactOptional(),
          height: z
            .number()
            .meta({ description: 'Page height in units', examples: [29.7] })
            .exactOptional(),
          margins: z
            .object({
              bottom: z
                .number()
                .meta({ description: 'Page or label margin from bottom', examples: [0.5] })
                .exactOptional(),
              right: z
                .number()
                .meta({ description: 'Page or label margin from right', examples: [0.5] })
                .exactOptional(),
            })
            .exactOptional(),
          width: z
            .number()
            .meta({ description: 'Page width in units', examples: [21] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Defines page or label size, margins and components on page or label' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Template configuration' })

export type TemplateDefinitionNewSchema = z.infer<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = z.object({
  created_at: z
    .string()
    .meta({ examples: ['2020-04-01 12:03:12'] })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'Internal workspace id', examples: [1] })
    .exactOptional(),
  identifier: z
    .string()
    .meta({
      description: 'The unique workspace idenfitifer specified by your application',
      examples: ['demo.example@actualreports.com'],
    })
    .exactOptional(),
  is_master_workspace: z
    .boolean()
    .meta({ description: 'True if a master workspace', examples: [false] })
    .exactOptional(),
})

export type WorkspaceSchema = z.infer<typeof WorkspaceSchema>
