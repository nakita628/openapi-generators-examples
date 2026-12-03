import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DescriptorTypeSchema,
  DescriptorTypeWithPlainSchema,
  FileWrapperSchema,
  ToolClassSchema,
  ToolFileSchema,
  ToolSchema,
  ToolVersionSchema,
} from './components'

export const contract = {
  getServiceInfo: oc
    .route({
      method: 'GET',
      path: '/service-info',
      tags: ['service-info'],
      summary:
        'Show information about this service. It is assumed that removing this endpoint from a URL will result in a valid URL to query against',
      successDescription:
        'A successful operation to request the service information about this running service.',
    })
    .output(
      z
        .object({
          id: z
            .string()
            .meta({
              description:
                'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
              examples: ['org.ga4gh.myservice'],
            }),
          name: z
            .string()
            .meta({
              description: 'Name of this service. Should be human readable.',
              examples: ['My project'],
            }),
          type: z
            .object({
              group: z
                .string()
                .meta({
                  description:
                    "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                  examples: ['org.ga4gh'],
                }),
              artifact: z
                .string()
                .meta({
                  description:
                    'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                  examples: ['beacon'],
                }),
              version: z
                .string()
                .meta({
                  description:
                    'Version of the API or specification. GA4GH specifications use semantic versioning.',
                  examples: ['1.0.0'],
                }),
            })
            .meta({ description: 'Type of a GA4GH service' }),
          description: z
            .string()
            .meta({
              description:
                'Description of the service. Should be human readable and provide information about the service.',
              examples: ['This service provides...'],
            })
            .exactOptional(),
          organization: z
            .object({
              name: z
                .string()
                .meta({
                  description: 'Name of the organization responsible for the service',
                  examples: ['My organization'],
                }),
              url: z
                .url()
                .meta({
                  description: 'URL of the website of the organization (RFC 3986 format)',
                  examples: ['https://example.com'],
                }),
            })
            .meta({ description: 'Organization providing the service' }),
          contactUrl: z
            .url()
            .meta({
              description:
                'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
              examples: ['mailto:support@example.com'],
            })
            .exactOptional(),
          documentationUrl: z
            .url()
            .meta({
              description:
                'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
              examples: ['https://docs.myservice.example.com'],
            })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
              examples: ['2019-06-04T12:58:19Z'],
            })
            .exactOptional(),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Timestamp describing when the service was last updated (RFC 3339 format)',
              examples: ['2019-06-04T12:58:19Z'],
            })
            .exactOptional(),
          environment: z
            .string()
            .meta({
              description:
                'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
              examples: ['test'],
            })
            .exactOptional(),
          version: z
            .string()
            .meta({
              description:
                'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
              examples: ['1.0.0'],
            }),
        })
        .meta({ description: 'GA4GH service' }),
    ),
  getToolsId: oc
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
    .output(ToolSchema),
  getToolsIdVersions: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
      }),
    )
    .output(z.array(ToolVersionSchema)),
  getToolsIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/tools/{id}/versions/{version_id}',
      tags: ['GA4GH'],
      summary: 'List one specific tool version, acts as an anchor for self references',
      description: 'This endpoint returns one specific tool version.',
      successDescription: 'A tool version.',
    })
    .input(z.object({ id: z.string(), version_id: z.string() }))
    .output(ToolVersionSchema),
  getTools: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
      }),
    )
    .output(z.array(ToolSchema)),
  getToolsIdVersionsVersionIdTypeDescriptor: oc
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
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
    )
    .output(FileWrapperSchema),
  getToolsIdVersionsVersionIdTypeDescriptorRelativePath: oc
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
    .output(FileWrapperSchema),
  getToolsIdVersionsVersionIdTypeTests: oc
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
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
    )
    .output(z.array(FileWrapperSchema)),
  getToolsIdVersionsVersionIdTypeFiles: oc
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
    .output(z.array(ToolFileSchema)),
  getToolsIdVersionsVersionIdContainerfile: oc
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
    .output(z.array(FileWrapperSchema)),
  getToolClasses: oc
    .route({
      method: 'GET',
      path: '/toolClasses',
      tags: ['GA4GH'],
      summary: 'List all tool types',
      description: 'This endpoint returns all tool-classes available.\n',
      successDescription: 'A list of potential tool classes.',
    })
    .output(z.array(ToolClassSchema)),
}
