import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ response: v.array(TemplateSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(TemplateDefinitionNewSchema)
    .output(v.partial(v.object({ response: TemplateDefinitionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesOutput: t.procedure
    .input(
      v.object({
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.pipe(
          v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
          v.metadata({ examples: ['pdf'] }),
        ),
        output: v.pipe(
          v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
          v.metadata({ examples: ['base64'] }),
        ),
        body: BatchDataSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          meta: v.partial(
            v.object({
              'content-type': v.pipe(
                v.string(),
                v.description('Document content type.'),
                v.metadata({ examples: ['application/pdf'] }),
              ),
              display_name: v.pipe(
                v.string(),
                v.description('Document name without the file extension.'),
                v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'] }),
              ),
              encoding: v.pipe(
                v.string(),
                v.description('Document encoding'),
                v.metadata({ examples: ['base64'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                ),
                v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'] }),
              ),
            }),
          ),
          response: v.pipe(
            v.string(),
            v.description(
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            ),
            v.metadata({ examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19375] })),
      }),
    )
    .output(v.partial(v.object({ response: TemplateDefinitionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19375] })),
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
                  v.description(
                    'Defines page size if layout is repeated on the page e.g sheet labels',
                  ),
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
    )
    .output(v.partial(v.object({ response: TemplateDefinitionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19375] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          response: v.partial(
            v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdCopy: t.procedure
    .input(
      v.object({
        templateId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19375] })),
        name: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ response: TemplateDefinitionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdEditor: t.procedure
    .input(
      v.object({
        templateId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19375] })),
        language: v.optional(v.picklist(['en', 'et', 'cs', 'sk', 'ru'])),
        body: v.pipe(v.object({}), v.metadata({ examples: [{ id: 12312, name: 'Sample Data' }] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          response: v.pipe(
            v.string(),
            v.metadata({
              examples: [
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
      v.object({
        templateId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19375] })),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.pipe(
          v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
          v.metadata({ examples: ['pdf'] }),
        ),
        output: v.pipe(
          v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
          v.metadata({ examples: ['base64'] }),
        ),
        id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12312] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          meta: v.partial(
            v.object({
              'content-type': v.pipe(
                v.string(),
                v.description('Document content type.'),
                v.metadata({ examples: ['application/pdf'] }),
              ),
              display_name: v.pipe(
                v.string(),
                v.description('Document name without the file extension.'),
                v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'] }),
              ),
              encoding: v.pipe(
                v.string(),
                v.description('Document encoding'),
                v.metadata({ examples: ['base64'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                ),
                v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'] }),
              ),
            }),
          ),
          response: v.pipe(
            v.string(),
            v.description(
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            ),
            v.metadata({ examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
