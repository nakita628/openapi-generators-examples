import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ id: z.string(), includeVersions: z.stringbool().default(true).exactOptional() }),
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
    z.object({
      id: z.string(),
      offset: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1000)
        .exactOptional(),
    }),
  )
  .output(z.array(ToolVersionSchema))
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
  .input(z.object({ id: z.string(), version_id: z.string() }))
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
    z.object({
      id: z.string().exactOptional(),
      alias: z.string().exactOptional(),
      toolClass: z.string().exactOptional(),
      descriptorType: DescriptorTypeSchema.exactOptional(),
      tags: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1),
          ),
        )
        .exactOptional(),
      registry: z.string().exactOptional(),
      organization: z.string().exactOptional(),
      name: z.string().exactOptional(),
      toolname: z.string().exactOptional(),
      description: z.string().exactOptional(),
      author: z.string().exactOptional(),
      checker: z.stringbool().exactOptional(),
      includeVersions: z.stringbool().default(true).exactOptional(),
      offset: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1000)
        .exactOptional(),
    }),
  )
  .output(z.array(ToolSchema))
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
  .input(z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }))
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
    z.object({
      id: z.string(),
      type: DescriptorTypeWithPlainSchema,
      version_id: z.string(),
      relative_path: z.string().regex(/.+/),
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
  .input(z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }))
  .output(z.array(FileWrapperSchema))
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
    z.object({
      id: z.string(),
      type: DescriptorTypeSchema,
      version_id: z.string(),
      format: z.literal('zip').exactOptional(),
    }),
  )
  .output(z.array(ToolFileSchema))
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
  .input(z.object({ id: z.string(), version_id: z.string() }))
  .output(z.array(FileWrapperSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
