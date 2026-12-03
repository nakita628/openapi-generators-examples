import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.object({ response: z.array(TemplateSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(TemplateDefinitionNewSchema)
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesOutput: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ examples: ['My document'] })
          .exactOptional(),
        format: z
          .enum(['pdf', 'html', 'zip', 'xlsx'])
          .default('pdf')
          .meta({ examples: ['pdf'] })
          .exactOptional(),
        output: z
          .enum(['base64', 'url', 'I'])
          .default('base64')
          .meta({ examples: ['base64'] })
          .exactOptional(),
        body: BatchDataSchema,
      }),
    )
    .output(
      z.object({
        meta: z
          .object({
            'content-type': z
              .string()
              .meta({ description: 'Document content type.', examples: ['application/pdf'] })
              .exactOptional(),
            display_name: z
              .string()
              .meta({
                description: 'Document name without the file extension.',
                examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
              })
              .exactOptional(),
            encoding: z
              .string()
              .meta({ description: 'Document encoding', examples: ['base64'] })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        response: z
          .string()
          .meta({
            description:
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(z.object({ templateId: z.int().meta({ examples: [19375] }) }))
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateId: t.procedure
    .input(
      z.object({
        templateId: z.int().meta({ examples: [19375] }),
        isDraft: z
          .boolean()
          .meta({
            description: 'Indicates if the template is a draft or published.',
            examples: [true],
          })
          .exactOptional(),
        layout: z
          .object({
            emptyLabels: z
              .int()
              .meta({
                description: 'Defines how many pages or labels should be empty',
                examples: [0],
              })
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
          .meta({
            description: 'Defines page or label size, margins and components on page or label',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'A list of tags assigned to a template',
            examples: [['invoice', 'orders']],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(z.object({ templateId: z.int().meta({ examples: [19375] }) }))
    .output(
      z.object({
        response: z
          .object({
            success: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdCopy: t.procedure
    .input(
      z.object({
        templateId: z.int().meta({ examples: [19375] }),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdEditor: t.procedure
    .input(
      z.object({
        templateId: z.int().meta({ examples: [19375] }),
        language: z.enum(['en', 'et', 'cs', 'sk', 'ru']).exactOptional(),
        body: z.object({}).meta({ examples: [{ id: 12312, name: 'Sample Data' }] }),
      }),
    )
    .output(
      z.object({
        response: z
          .string()
          .meta({
            examples: [
              'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdOutput: t.procedure
    .input(
      z.object({
        templateId: z.int().meta({ examples: [19375] }),
        name: z
          .string()
          .meta({ examples: ['My document'] })
          .exactOptional(),
        format: z
          .enum(['pdf', 'html', 'zip', 'xlsx'])
          .default('pdf')
          .meta({ examples: ['pdf'] })
          .exactOptional(),
        output: z
          .enum(['base64', 'url', 'I'])
          .default('base64')
          .meta({ examples: ['base64'] })
          .exactOptional(),
        id: z
          .int()
          .meta({ examples: [12312] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        meta: z
          .object({
            'content-type': z
              .string()
              .meta({ description: 'Document content type.', examples: ['application/pdf'] })
              .exactOptional(),
            display_name: z
              .string()
              .meta({
                description: 'Document name without the file extension.',
                examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
              })
              .exactOptional(),
            encoding: z
              .string()
              .meta({ description: 'Document encoding', examples: ['base64'] })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        response: z
          .string()
          .meta({
            description:
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
