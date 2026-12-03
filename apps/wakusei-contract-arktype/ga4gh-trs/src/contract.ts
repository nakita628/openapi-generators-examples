import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        id: type('string').describe(
          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
        ),
        name: type('string').describe('Name of this service. Should be human readable.'),
        type: type({
          group: type('string').describe(
            "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
          ),
          artifact: type('string').describe(
            'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
          ),
          version: type('string').describe(
            'Version of the API or specification. GA4GH specifications use semantic versioning.',
          ),
        }).describe('Type of a GA4GH service'),
        'description?': type('string').describe(
          'Description of the service. Should be human readable and provide information about the service.',
        ),
        organization: type({
          name: type('string').describe('Name of the organization responsible for the service'),
          url: type('string.url').describe(
            'URL of the website of the organization (RFC 3986 format)',
          ),
        }).describe('Organization providing the service'),
        'contactUrl?': type('string.url').describe(
          'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
        ),
        'documentationUrl?': type('string.url').describe(
          'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
        ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp describing when the service was last updated (RFC 3339 format)'),
        'environment?': type('string').describe(
          'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
        ),
        version: type('string').describe(
          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
        ),
      }).describe('GA4GH service'),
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
      type({
        id: type('string'),
        'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type(ToolVersionSchema).array()),
  getToolsIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/tools/{id}/versions/{version_id}',
      tags: ['GA4GH'],
      summary: 'List one specific tool version, acts as an anchor for self references',
      description: 'This endpoint returns one specific tool version.',
      successDescription: 'A tool version.',
    })
    .input(type({ id: type('string'), version_id: type('string') }))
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
    .output(type(ToolSchema).array()),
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
      type({ id: type('string'), type: DescriptorTypeWithPlainSchema, version_id: type('string') }),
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
      type({
        id: type('string'),
        type: DescriptorTypeWithPlainSchema,
        version_id: type('string'),
        relative_path: type('string').and(/.+/),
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
      type({ id: type('string'), type: DescriptorTypeWithPlainSchema, version_id: type('string') }),
    )
    .output(type(FileWrapperSchema).array()),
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
      type({
        id: type('string'),
        type: DescriptorTypeSchema,
        version_id: type('string'),
        'format?': type("'zip'"),
      }),
    )
    .output(type(ToolFileSchema).array()),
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
    .input(type({ id: type('string'), version_id: type('string') }))
    .output(type(FileWrapperSchema).array()),
  getToolClasses: oc
    .route({
      method: 'GET',
      path: '/toolClasses',
      tags: ['GA4GH'],
      summary: 'List all tool types',
      description: 'This endpoint returns all tool-classes available.\n',
      successDescription: 'A list of potential tool classes.',
    })
    .output(type(ToolClassSchema).array()),
}
