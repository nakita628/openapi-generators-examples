import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
            ),
            v.metadata({ examples: ['org.ga4gh.myservice'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of this service. Should be human readable.'),
            v.metadata({ examples: ['My project'] }),
          ),
          type: v.pipe(
            v.object({
              group: v.pipe(
                v.string(),
                v.description(
                  "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                ),
                v.metadata({ examples: ['org.ga4gh'] }),
              ),
              artifact: v.pipe(
                v.string(),
                v.description(
                  'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                ),
                v.metadata({ examples: ['beacon'] }),
              ),
              version: v.pipe(
                v.string(),
                v.description(
                  'Version of the API or specification. GA4GH specifications use semantic versioning.',
                ),
                v.metadata({ examples: ['1.0.0'] }),
              ),
            }),
            v.description('Type of a GA4GH service'),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Description of the service. Should be human readable and provide information about the service.',
              ),
              v.metadata({ examples: ['This service provides...'] }),
            ),
          ),
          organization: v.pipe(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Name of the organization responsible for the service'),
                v.metadata({ examples: ['My organization'] }),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('URL of the website of the organization (RFC 3986 format)'),
                v.metadata({ examples: ['https://example.com'] }),
              ),
            }),
            v.description('Organization providing the service'),
          ),
          contactUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
              ),
              v.metadata({ examples: ['mailto:support@example.com'] }),
            ),
          ),
          documentationUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
              ),
              v.metadata({ examples: ['https://docs.myservice.example.com'] }),
            ),
          ),
          createdAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
              ),
              v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
            ),
          ),
          updatedAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Timestamp describing when the service was last updated (RFC 3339 format)',
              ),
              v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
            ),
          ),
          environment: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
              ),
              v.metadata({ examples: ['test'] }),
            ),
          ),
          version: v.pipe(
            v.string(),
            v.description(
              'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
            ),
            v.metadata({ examples: ['1.0.0'] }),
          ),
        }),
        v.description('GA4GH service'),
      ),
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
    .output(v.array(ToolVersionSchema)),
  getToolsIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/tools/{id}/versions/{version_id}',
      tags: ['GA4GH'],
      summary: 'List one specific tool version, acts as an anchor for self references',
      description: 'This endpoint returns one specific tool version.',
      successDescription: 'A tool version.',
    })
    .input(v.object({ id: v.string(), version_id: v.string() }))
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
    .output(v.array(ToolSchema)),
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
      v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }),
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
      v.object({
        id: v.string(),
        type: DescriptorTypeWithPlainSchema,
        version_id: v.string(),
        relative_path: v.pipe(v.string(), v.regex(/.+/)),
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
      v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }),
    )
    .output(v.array(FileWrapperSchema)),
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
      v.object({
        id: v.string(),
        type: DescriptorTypeSchema,
        version_id: v.string(),
        format: v.optional(v.literal('zip')),
      }),
    )
    .output(v.array(ToolFileSchema)),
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
    .input(v.object({ id: v.string(), version_id: v.string() }))
    .output(v.array(FileWrapperSchema)),
  getToolClasses: oc
    .route({
      method: 'GET',
      path: '/toolClasses',
      tags: ['GA4GH'],
      summary: 'List all tool types',
      description: 'This endpoint returns all tool-classes available.\n',
      successDescription: 'A list of potential tool classes.',
    })
    .output(v.array(ToolClassSchema)),
}
