import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BatchDataSchema,
  ComponentSchema,
  TemplateDefinitionNewSchema,
  TemplateDefinitionSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(Schema.Array(TemplateSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(TemplateDefinitionNewSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesOutput: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
          format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('pdf')))
            .annotate({ jsonSchemaExamples: ['pdf'] }),
          output: Schema.Literals(['base64', 'url', 'I'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
            .annotate({ jsonSchemaExamples: ['base64'] }),
          body: BatchDataSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              'content-type': Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document content type.',
                  jsonSchemaExamples: ['application/pdf'],
                }),
              ),
              display_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document name without the file extension.',
                  jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
                }),
              ),
              encoding: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document encoding',
                  jsonSchemaExamples: ['base64'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Document name. This value is automatically generated if name attribute is not defined in request.',
                  jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
                }),
              ),
            }),
          ),
          response: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
              jsonSchemaExamples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19375] }),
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
                Schema.Number.annotate({
                  description: 'Page height in units',
                  jsonSchemaExamples: [29.7],
                }),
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
                  description:
                    'Defines page size if layout is repeated on the page e.g sheet labels',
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
                Schema.Number.annotate({
                  description: 'Page width in units',
                  jsonSchemaExamples: [21],
                }),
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
                  Schema.Number.annotate({
                    description: 'Page width in units',
                    jsonSchemaExamples: [21],
                  }),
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.Struct({
              success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19375] }),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdEditor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19375] }),
          language: Schema.optionalKey(Schema.Literals(['en', 'et', 'cs', 'sk', 'ru'])),
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [{ id: 12312, name: 'Sample Data' }],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdOutput: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19375] }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
          format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('pdf')))
            .annotate({ jsonSchemaExamples: ['pdf'] }),
          output: Schema.Literals(['base64', 'url', 'I'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
            .annotate({ jsonSchemaExamples: ['base64'] }),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12312] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              'content-type': Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document content type.',
                  jsonSchemaExamples: ['application/pdf'],
                }),
              ),
              display_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document name without the file extension.',
                  jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
                }),
              ),
              encoding: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document encoding',
                  jsonSchemaExamples: ['base64'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Document name. This value is automatically generated if name attribute is not defined in request.',
                  jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
                }),
              ),
            }),
          ),
          response: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
              jsonSchemaExamples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
