import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ComponentSchema,
  TemplateDefinitionNewSchema,
  TemplateDefinitionSchema,
  TemplateSchema,
} from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Templates'],
    summary: 'Get templates',
    description: 'Returns a list of templates available for the authenticated workspace',
    successDescription: 'An array of template objects',
  })
  .output(type({ 'response?': type(TemplateSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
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
  .output(type({ 'response?': TemplateDefinitionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesOutput = os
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
    type({
      'name?': type('string'),
      'format?': type("'pdf' | 'html' | 'zip' | 'xlsx'"),
      'output?': type("'base64' | 'url' | 'I'"),
    }),
  )
  .output(
    type({
      'meta?': type({
        'content-type?': type('string').describe('Document content type.'),
        'display_name?': type('string').describe('Document name without the file extension.'),
        'encoding?': type('string').describe('Document encoding'),
        'name?': type('string').describe(
          'Document name. This value is automatically generated if name attribute is not defined in request.',
        ),
      }),
      'response?': type('string').describe(
        'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/templates/templateId',
    tags: ['Templates'],
    summary: 'Get template',
    description: 'Returns template configuration',
    successDescription: 'Template configuration as JSON object',
  })
  .input(
    type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'response?': TemplateDefinitionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesTemplateId = os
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
    type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    }),
  )
  .output(type({ 'response?': TemplateDefinitionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/templates/templateId',
    tags: ['Templates'],
    summary: 'Delete template',
    description: 'Deletes the template from workspace',
    successDescription: 'The request was successfully executed.',
  })
  .input(
    type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'response?': type({ 'success?': 'boolean' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdCopy = os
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
    type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
    }),
  )
  .output(type({ 'response?': TemplateDefinitionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdEditor = os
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
    type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'language?': type("'en' | 'et' | 'cs' | 'sk' | 'ru'"),
    }),
  )
  .output(type({ 'response?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdOutput = os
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
    type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
      'format?': type("'pdf' | 'html' | 'zip' | 'xlsx'"),
      'output?': type("'base64' | 'url' | 'I'"),
      'id?': type('number.integer'),
    }),
  )
  .output(
    type({
      'meta?': type({
        'content-type?': type('string').describe('Document content type.'),
        'display_name?': type('string').describe('Document name without the file extension.'),
        'encoding?': type('string').describe('Document encoding'),
        'name?': type('string').describe(
          'Document name. This value is automatically generated if name attribute is not defined in request.',
        ),
      }),
      'response?': type('string').describe(
        'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
