import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({ response: z.array(TemplateSchema).exactOptional() })),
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
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() })),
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
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
      }),
    )
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() })),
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
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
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
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() })),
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
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
      }),
    )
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
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.object({ response: TemplateDefinitionSchema.exactOptional() })),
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
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
        language: z.enum(['en', 'et', 'cs', 'sk', 'ru']).exactOptional(),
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
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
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
    .input(z.object({ workspaceId: z.string() }))
    .output(z.object({ response: WorkspaceSchema.exactOptional() })),
  deleteWorkspacesWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/workspaceId',
      tags: ['Workspaces'],
      summary: 'Delete workspace',
      description: 'Deletes the workspace',
      successDescription: 'The request was successfully executed.',
    })
    .input(z.object({ workspaceId: z.string() }))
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
    ),
}
