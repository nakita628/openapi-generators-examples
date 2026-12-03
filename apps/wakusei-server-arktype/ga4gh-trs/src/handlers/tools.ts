import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescriptorTypeSchema,
  DescriptorTypeWithPlainSchema,
  FileWrapperSchema,
  ToolFileSchema,
  ToolSchema,
  ToolVersionSchema,
} from '../components'

export const getToolsId = os
  .route({
    method: 'GET',
    path: '/tools/{id}',
    tags: ['GA4GH'],
    summary: 'List one specific tool, acts as an anchor for self references',
    description:
      'This endpoint returns one specific tool (which has ToolVersions nested inside it).',
    successDescription: 'A tool.',
  })
  .input(
    type({
      id: type('string'),
      'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ToolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersions = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions',
    tags: ['GA4GH'],
    summary: 'List versions of a tool',
    description:
      'Returns all versions of the specified tool. Results may be paginated using the offset and limit query parameters.',
    successDescription: 'An array of tool versions.',
  })
  .input(
    type({
      id: type('string'),
      'offset?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ToolVersionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions/{version_id}',
    tags: ['GA4GH'],
    summary: 'List one specific tool version, acts as an anchor for self references',
    description: 'This endpoint returns one specific tool version.',
    successDescription: 'A tool version.',
  })
  .input(type({ id: type('string'), version_id: type('string') }))
  .output(ToolVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTools = os
  .route({
    method: 'GET',
    path: '/tools',
    tags: ['GA4GH'],
    summary: 'List all tools',
    description:
      'This endpoint returns all tools available or a filtered subset using metadata query parameters.\n',
    successDescription: 'An array of Tools that match the filter.',
  })
  .input(
    type({
      'id?': type('string'),
      'alias?': type('string'),
      'toolClass?': type('string'),
      'descriptorType?': DescriptorTypeSchema,
      'tags?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] >= 1')),
        ),
      ),
      'registry?': type('string'),
      'organization?': type('string'),
      'name?': type('string'),
      'toolname?': type('string'),
      'description?': type('string'),
      'author?': type('string'),
      'checker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ToolSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersionsVersionIdTypeDescriptor = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions/{version_id}/{type}/descriptor',
    tags: ['GA4GH'],
    summary: 'Get the tool descriptor for the specified tool',
    description:
      'Returns the descriptor for the specified tool (examples include CWL, WDL, Nextflow, Galaxy, or Snakemake documents).',
    successDescription: 'The tool descriptor.',
  })
  .input(
    type({ id: type('string'), type: DescriptorTypeWithPlainSchema, version_id: type('string') }),
  )
  .output(FileWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersionsVersionIdTypeDescriptorRelativePath = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path}',
    tags: ['GA4GH'],
    summary: 'Get additional tool descriptor files relative to the main file',
    description:
      'Descriptors can often include imports that refer to additional descriptors. This returns additional descriptors for the specified tool in the same or other directories that can be reached as a relative path. This endpoint can be useful for workflow engine implementations like cwltool to programmatically download all the descriptors for a tool and run it. This can optionally include other files described with FileWrappers such as test parameters and containerfiles.',
    successDescription: 'The tool descriptor.',
  })
  .input(
    type({
      id: type('string'),
      type: DescriptorTypeWithPlainSchema,
      version_id: type('string'),
      relative_path: type('string').and(/.+/),
    }),
  )
  .output(FileWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersionsVersionIdTypeTests = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions/{version_id}/{type}/tests',
    tags: ['GA4GH'],
    summary: 'Get a list of test JSONs',
    description:
      'Get a list of test JSONs (these allow you to execute the tool successfully) suitable for use with this descriptor type.',
    successDescription: 'The tool test JSON response.',
  })
  .input(
    type({ id: type('string'), type: DescriptorTypeWithPlainSchema, version_id: type('string') }),
  )
  .output(type(FileWrapperSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersionsVersionIdTypeFiles = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions/{version_id}/{type}/files',
    tags: ['GA4GH'],
    summary: 'Get a list of objects that contain the relative path and file type',
    description:
      'Get a list of objects that contain the relative path and file type. The descriptors are intended for use with the /tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path} endpoint. Returns a zip file of all files when format=zip is specified.',
    successDescription: 'The array of File JSON responses.',
  })
  .input(
    type({
      id: type('string'),
      type: DescriptorTypeSchema,
      version_id: type('string'),
      'format?': type("'zip'"),
    }),
  )
  .output(type(ToolFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsIdVersionsVersionIdContainerfile = os
  .route({
    method: 'GET',
    path: '/tools/{id}/versions/{version_id}/containerfile',
    tags: ['GA4GH'],
    summary: 'Get the container specification(s) for the specified image.',
    description:
      'Returns the container specifications(s) for the specified image. For example, a CWL CommandlineTool can be associated with one specification for a container, a CWL Workflow can be associated with multiple specifications for containers.',
    successDescription: 'The tool payload.',
  })
  .input(type({ id: type('string'), version_id: type('string') }))
  .output(type(FileWrapperSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
