import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.string(),
      includeVersions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
    v.object({
      id: v.string(),
      offset: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .output(v.array(ToolVersionSchema))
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
  .input(v.object({ id: v.string(), version_id: v.string() }))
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
    v.object({
      id: v.optional(v.string()),
      alias: v.optional(v.string()),
      toolClass: v.optional(v.string()),
      descriptorType: v.optional(DescriptorTypeSchema),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
        ),
      ),
      registry: v.optional(v.string()),
      organization: v.optional(v.string()),
      name: v.optional(v.string()),
      toolname: v.optional(v.string()),
      description: v.optional(v.string()),
      author: v.optional(v.string()),
      checker: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeVersions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offset: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .output(v.array(ToolSchema))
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
  .input(v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }))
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
    v.object({
      id: v.string(),
      type: DescriptorTypeWithPlainSchema,
      version_id: v.string(),
      relative_path: v.pipe(v.string(), v.regex(/.+/)),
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
  .input(v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }))
  .output(v.array(FileWrapperSchema))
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
    v.object({
      id: v.string(),
      type: DescriptorTypeSchema,
      version_id: v.string(),
      format: v.optional(v.literal('zip')),
    }),
  )
  .output(v.array(ToolFileSchema))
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
  .input(v.object({ id: v.string(), version_id: v.string() }))
  .output(v.array(FileWrapperSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
