import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ComponentSchema,
  TemplateDefinitionNewSchema,
  TemplateDefinitionSchema,
  TemplateSchema,
  WorkspaceSchema,
} from './components'

export const contract = {
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Get templates',
      description: 'Returns a list of templates available for the authenticated workspace',
      successDescription: 'An array of template objects',
    })
    .output(v.partial(v.object({ response: v.array(TemplateSchema) }))),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Create template',
      description:
        'Creates a new template. If template configuration is not specified in the request body then an empty template is created. Template is placed to the workspace specified in authentication params. Template configuration must be sent in the request body.',
      successDescription: 'Template configuration as JSON object',
    })
    .input(TemplateDefinitionNewSchema)
    .output(v.partial(v.object({ response: TemplateDefinitionSchema }))),
  postTemplatesOutput: oc
    .route({
      method: 'POST',
      path: '/templates/output',
      tags: ['Documents'],
      summary: 'Generate document (multiple templates)',
      description:
        'Allows to merge multiples template with data and returns base64 encoded document or public URL to a document. NB! When the public URL option is used, the document is stored for 30 days and automatically deleted.',
      successDescription: 'Document data',
    })
    .input(
      v.object({
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.optional(
          v.pipe(
            v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
            v.metadata({ examples: ['pdf'] }),
          ),
        ),
        output: v.optional(
          v.pipe(
            v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
            v.metadata({ examples: ['base64'] }),
          ),
        ),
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
    ),
  getTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/templates/templateId',
      tags: ['Templates'],
      summary: 'Get template',
      description: 'Returns template configuration',
      successDescription: 'Template configuration as JSON object',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
    )
    .output(v.partial(v.object({ response: TemplateDefinitionSchema }))),
  putTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/templates/templateId',
      tags: ['Templates'],
      summary: 'Update template',
      description:
        'Updates template configuration. The template configuration for pages and layout must be complete as the entire configuration is replaced and not merged.',
      successDescription: 'Template configuration as JSON object',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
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
    .output(v.partial(v.object({ response: TemplateDefinitionSchema }))),
  deleteTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/templates/templateId',
      tags: ['Templates'],
      summary: 'Delete template',
      description: 'Deletes the template from workspace',
      successDescription: 'The request was successfully executed.',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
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
    ),
  postTemplatesTemplateIdCopy: oc
    .route({
      method: 'POST',
      path: '/templates/templateId/copy',
      tags: ['Templates'],
      summary: 'Copy template',
      description:
        'Creates a copy of a template to the workspace specified in authentication parameters.',
      successDescription: 'Template configuration as JSON object',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ response: TemplateDefinitionSchema }))),
  postTemplatesTemplateIdEditor: oc
    .route({
      method: 'POST',
      path: '/templates/templateId/editor',
      tags: ['Templates'],
      summary: 'Open editor',
      description:
        'Returns an unique URL which you can use to redirect your user to the editor from your application or use the generated URL as iframe source to show the editor within your application.\n',
      successDescription:
        'Returns an URL which you can use to redirect your user to the editor or use as iframe source',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        language: v.optional(v.picklist(['en', 'et', 'cs', 'sk', 'ru'])),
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
    ),
  postTemplatesTemplateIdOutput: oc
    .route({
      method: 'POST',
      path: '/templates/templateId/output',
      tags: ['Documents'],
      summary: 'Generate document',
      description:
        'Merges template with data and returns base64 encoded document or a public URL to a document. You can send json encoded data in request body or a public URL to your json file as the data parameter. NB! When the public URL option is used, the document is stored for 30 days and automatically deleted.',
      successDescription: 'Document data',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.optional(
          v.pipe(
            v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
            v.metadata({ examples: ['pdf'] }),
          ),
        ),
        output: v.optional(
          v.pipe(
            v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
            v.metadata({ examples: ['base64'] }),
          ),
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
    ),
  getWorkspacesWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/workspaces/workspaceId',
      tags: ['Workspaces'],
      summary: 'Get workspace',
      description: 'Returns workspace information',
      successDescription: 'Workspace information',
    })
    .input(v.object({ workspaceId: v.string() }))
    .output(v.partial(v.object({ response: WorkspaceSchema }))),
  deleteWorkspacesWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/workspaceId',
      tags: ['Workspaces'],
      summary: 'Delete workspace',
      description: 'Deletes the workspace',
      successDescription: 'The request was successfully executed.',
    })
    .input(v.object({ workspaceId: v.string() }))
    .output(
      v.partial(
        v.object({
          response: v.partial(
            v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
          ),
        }),
      ),
    ),
}
