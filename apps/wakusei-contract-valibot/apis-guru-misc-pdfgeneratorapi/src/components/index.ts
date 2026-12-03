import * as v from 'valibot'

export const DataSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12312] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Sample Data'] })),
  }),
)

export type DataSchema = v.InferOutput<typeof DataSchema>

export const BatchDataSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        data: DataSchema,
        template: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Template id'),
          v.metadata({ examples: [52272] }),
        ),
      }),
    ),
  ),
  v.metadata({
    examples: [
      [
        { data: { key: 'value' }, template: 52272 },
        { data: { key2: 'value2' }, template: 52273 },
      ],
    ],
  }),
)

export type BatchDataSchema = v.InferOutput<typeof BatchDataSchema>

export const ComponentSchema = v.pipe(
  v.partial(
    v.object({
      cls: v.pipe(
        v.picklist([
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
        ]),
        v.description('Defines component class/type'),
        v.metadata({ examples: ['labelComponent'] }),
      ),
      dataIndex: v.pipe(
        v.string(),
        v.description(
          'Defines data field for Table and Container components which are used to iterate over list of items',
        ),
        v.metadata({ examples: ['line_items'] }),
      ),
      height: v.pipe(v.number(), v.description('Height in units'), v.metadata({ examples: [1] })),
      id: v.pipe(
        v.string(),
        v.description('Component id'),
        v.metadata({ examples: ['component-12313'] }),
      ),
      left: v.pipe(
        v.number(),
        v.description('Position from the page left in units'),
        v.metadata({ examples: [2.5] }),
      ),
      top: v.pipe(
        v.number(),
        v.description('Position from the page top in units'),
        v.metadata({ examples: [4.2] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('Component value'),
        v.metadata({ examples: ['${price}'] }),
      ),
      width: v.pipe(v.number(), v.description('Width in units'), v.metadata({ examples: [3.5] })),
      zindex: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Defines the rendering order on page. Components with smaller zindex are rendered before',
        ),
        v.metadata({ examples: [102] }),
      ),
    }),
  ),
  v.description('Template component definition'),
)

export type ComponentSchema = v.InferOutput<typeof ComponentSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier'),
        v.metadata({ examples: [24382] }),
      ),
      modified: v.pipe(
        v.string(),
        v.description('Timestamp when the template was modified'),
        v.metadata({ examples: ['2017-10-21 11:49:28'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Template name'),
        v.metadata({ examples: ['Invoice template'] }),
      ),
      owner: v.pipe(
        v.boolean(),
        v.description('Indicates if the workspace is the owner of the template'),
        v.metadata({ examples: [true] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('A list of tags assigned to a template'),
        v.metadata({ examples: [['invoice', 'orders']] }),
      ),
    }),
  ),
  v.description('Template object'),
)

export type TemplateSchema = v.InferOutput<typeof TemplateSchema>

export const TemplateDefinitionSchema = v.partial(
  v.object({
    dataSettings: v.pipe(
      v.partial(v.object({ filterBy: v.array(v.object({})), sortBy: v.array(v.object({})) })),
      v.description('Defines filter and sort option for root data set.'),
    ),
    editor: v.pipe(
      v.partial(v.object({ heightMultiplier: v.pipe(v.number(), v.metadata({ examples: [2] })) })),
      v.description('Configuration preferences for the editor'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier'),
      v.metadata({ examples: [24382] }),
    ),
    isDraft: v.pipe(
      v.boolean(),
      v.description('Indicates if the template is a draft or published.'),
      v.metadata({ examples: [true] }),
    ),
    layout: v.pipe(
      v.partial(
        v.object({
          emptyLabels: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Defines how many pages or labels should be empty'),
            v.metadata({ examples: [0] }),
          ),
          format: v.pipe(
            v.picklist(['A4', 'letter', 'custom']),
            v.description('Defines template page size'),
            v.metadata({ examples: ['A4'] }),
          ),
          height: v.pipe(
            v.number(),
            v.description('Page height in units'),
            v.metadata({ examples: [29.7] }),
          ),
          margins: v.pipe(
            v.partial(
              v.object({
                bottom: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                left: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                right: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                top: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
              }),
            ),
            v.description('Page margins in units'),
          ),
          orientation: v.pipe(
            v.picklist(['portrait', 'landscape']),
            v.description('Page orientation'),
            v.metadata({ examples: ['portrait'] }),
          ),
          repeatLayout: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  format: v.pipe(
                    v.picklist(['A4', 'letter', 'custom']),
                    v.description('Defines template page size'),
                    v.metadata({ examples: ['A4'] }),
                  ),
                  height: v.pipe(
                    v.number(),
                    v.description('Page height in units'),
                    v.metadata({ examples: [29.7] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('Page width in units'),
                    v.metadata({ examples: [21] }),
                  ),
                }),
              ),
            ),
            v.description('Defines page size if layout is repeated on the page e.g sheet labels'),
          ),
          rotation: v.pipe(
            v.union([v.literal(0), v.literal(90), v.literal(180), v.literal(270)]),
            v.description('Page rotation in degrees'),
            v.metadata({ examples: [0] }),
          ),
          unit: v.pipe(
            v.picklist(['cm', 'in']),
            v.description('Measure unit'),
            v.metadata({ examples: ['cm'] }),
          ),
          width: v.pipe(
            v.number(),
            v.description('Page width in units'),
            v.metadata({ examples: [21] }),
          ),
        }),
      ),
      v.description('Defines template layout (e.g page format, margins).'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Template name'),
      v.metadata({ examples: ['Invoice template'] }),
    ),
    pages: v.pipe(
      v.array(
        v.partial(
          v.object({
            components: v.array(ComponentSchema),
            height: v.pipe(
              v.number(),
              v.description('Page height in units'),
              v.metadata({ examples: [29.7] }),
            ),
            margins: v.partial(
              v.object({
                bottom: v.pipe(
                  v.number(),
                  v.description('Page or label margin from bottom'),
                  v.metadata({ examples: [0.5] }),
                ),
                right: v.pipe(
                  v.number(),
                  v.description('Page or label margin from right'),
                  v.metadata({ examples: [0.5] }),
                ),
              }),
            ),
            width: v.pipe(
              v.number(),
              v.description('Page width in units'),
              v.metadata({ examples: [21] }),
            ),
          }),
        ),
      ),
      v.description('Defines page or label size, margins and components on page or label'),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('A list of tags assigned to a template'),
      v.metadata({ examples: [['invoice', 'orders']] }),
    ),
  }),
)

export type TemplateDefinitionSchema = v.InferOutput<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = v.pipe(
  v.object({
    isDraft: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the template is a draft or published.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    layout: v.optional(
      v.pipe(
        v.partial(
          v.object({
            emptyLabels: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Defines how many pages or labels should be empty'),
              v.metadata({ examples: [0] }),
            ),
            format: v.pipe(
              v.picklist(['A4', 'letter', 'custom']),
              v.description('Defines template page size'),
              v.metadata({ examples: ['A4'] }),
            ),
            height: v.pipe(
              v.number(),
              v.description('Page height in units'),
              v.metadata({ examples: [29.7] }),
            ),
            margins: v.pipe(
              v.partial(
                v.object({
                  bottom: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                  left: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                  right: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                  top: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                }),
              ),
              v.description('Page margins in units'),
            ),
            orientation: v.pipe(
              v.picklist(['portrait', 'landscape']),
              v.description('Page orientation'),
              v.metadata({ examples: ['portrait'] }),
            ),
            repeatLayout: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    format: v.pipe(
                      v.picklist(['A4', 'letter', 'custom']),
                      v.description('Defines template page size'),
                      v.metadata({ examples: ['A4'] }),
                    ),
                    height: v.pipe(
                      v.number(),
                      v.description('Page height in units'),
                      v.metadata({ examples: [29.7] }),
                    ),
                    width: v.pipe(
                      v.number(),
                      v.description('Page width in units'),
                      v.metadata({ examples: [21] }),
                    ),
                  }),
                ),
              ),
              v.description('Defines page size if layout is repeated on the page e.g sheet labels'),
            ),
            rotaion: v.pipe(
              v.union([v.literal(0), v.literal(90), v.literal(180), v.literal(270)]),
              v.description('Page rotation in degrees'),
              v.metadata({ examples: [0] }),
            ),
            unit: v.pipe(
              v.picklist(['cm', 'in']),
              v.description('Measure unit'),
              v.metadata({ examples: ['cm'] }),
            ),
            width: v.pipe(
              v.number(),
              v.description('Page width in units'),
              v.metadata({ examples: [21] }),
            ),
          }),
        ),
        v.description('Defines template layout (e.g page format, margins).'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Template name'),
      v.metadata({ examples: ['Invoice template'] }),
    ),
    pages: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              components: v.array(ComponentSchema),
              height: v.pipe(
                v.number(),
                v.description('Page height in units'),
                v.metadata({ examples: [29.7] }),
              ),
              margins: v.partial(
                v.object({
                  bottom: v.pipe(
                    v.number(),
                    v.description('Page or label margin from bottom'),
                    v.metadata({ examples: [0.5] }),
                  ),
                  right: v.pipe(
                    v.number(),
                    v.description('Page or label margin from right'),
                    v.metadata({ examples: [0.5] }),
                  ),
                }),
              ),
              width: v.pipe(
                v.number(),
                v.description('Page width in units'),
                v.metadata({ examples: [21] }),
              ),
            }),
          ),
        ),
        v.description('Defines page or label size, margins and components on page or label'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of tags assigned to a template'),
        v.metadata({ examples: [['invoice', 'orders']] }),
      ),
    ),
  }),
  v.description('Template configuration'),
)

export type TemplateDefinitionNewSchema = v.InferOutput<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = v.partial(
  v.object({
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2020-04-01 12:03:12'] })),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Internal workspace id'),
      v.metadata({ examples: [1] }),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('The unique workspace idenfitifer specified by your application'),
      v.metadata({ examples: ['demo.example@actualreports.com'] }),
    ),
    is_master_workspace: v.pipe(
      v.boolean(),
      v.description('True if a master workspace'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type WorkspaceSchema = v.InferOutput<typeof WorkspaceSchema>
