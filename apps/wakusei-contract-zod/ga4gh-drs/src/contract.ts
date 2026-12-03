import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getServiceInfo: oc
    .route({
      method: 'GET',
      path: '/service-info',
      tags: ['Service Info'],
      summary: 'Retrieve information about this service',
      description:
        'Returns information about the DRS service along with stats pertaning to total object count and cumulative size in bytes.\n\nExtends the\n[v1.0.0 GA4GH Service Info specification](https://github.com/ga4gh-discovery/ga4gh-service-info)\nas the standardized format for GA4GH web services to self-describe.\n\nAccording to the \n[service-info type registry](https://github.com/ga4gh/TASC/blob/master/service-info/ga4gh-service-info.json)\nmaintained by the [Technical Alignment Sub Committee (TASC)](https://github.com/ga4gh/TASC),\na DRS service MUST have:\n  * a `type.group` value of `org.ga4gh`\n  * a `type.artifact` value of `drs`\n\ne.g.\n```\n{\n    "id": "com.example.drs",\n    "description": "Serves data according to DRS specification",\n    ...\n    "type": {\n        "group": "org.ga4gh",\n        "artifact": "drs",\n        "version": "1.5"\n    }\n    ...\n    "drs":{\n      "maxBulkRequestLength": 200,\n      "stats": {\n        "objectCount": 774560,\n        "totalObjectSize": 4018437188907752\n      }\n    }\n}\n```\n\nSee the [Service Registry Appendix](#tag/GA4GH-Service-Registry) for more information on how to register a DRS service with a service registry.',
      successDescription: 'Retrieve info about the DRS service',
    })
    .output(
      z.intersection(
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
        z.object({
          maxBulkRequestLength: z
            .int()
            .meta({
              description:
                'DEPRECATED - In 2.0 this will move to under the drs section of service info and not at the root level. The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
            }),
          type: z.object({ artifact: z.literal('drs').meta({ examples: ['drs'] }) }),
          drs: z
            .object({
              maxBulkRequestLength: z
                .int()
                .meta({
                  description:
                    'The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
                }),
              objectCount: z
                .int()
                .meta({ description: 'The total number of objects in this DRS service.' })
                .exactOptional(),
              totalObjectSize: z
                .int()
                .meta({
                  description:
                    'The total size of all objects in this DRS service in bytes.  As a general best practice, file bytes are counted for each unique file and not cloud mirrors or other redundant copies.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    ),
  getObjectsObjectId: oc
    .route({
      method: 'GET',
      path: '/objects/{object_id}',
      tags: ['Objects'],
      summary: 'Get info about a DrsObject.',
      description:
        'Returns object metadata, and a list of access methods that can be used to fetch object bytes.',
      successDescription: 'The `DrsObject` was found successfully',
    })
    .input(z.object({ object_id: z.string() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'An identifier unique to this `DrsObject`' }),
        name: z
          .string()
          .meta({
            description:
              'A string that can be used to name a `DrsObject`.\nThis string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
          })
          .exactOptional(),
        self_uri: z
          .string()
          .meta({
            description:
              'A drs:// hostname-based URI, as defined in the DRS documentation, that tells clients how to access this object.\nThe intent of this field is to make DRS objects self-contained, and therefore easier for clients to store and pass around.  For example, if you arrive at this DRS JSON by resolving a compact identifier-based DRS URI, the `self_uri` presents you with a hostname and properly encoded DRS ID for use in subsequent `access` endpoint calls.',
            examples: ['drs://drs.example.org/314159'],
          }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'For blobs, the blob size in bytes.\nFor bundles, the cumulative size, in bytes, of items in the `contents` field.',
          }),
        created_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Timestamp of content creation in RFC3339.\n(This is the creation time of the underlying content, not of the JSON object.)',
          }),
        updated_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Timestamp of content update in RFC3339, identical to `created_time` in systems that do not support updates. (This is the update time of the underlying content, not of the JSON object.)',
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'A string representing a version.\n(Some systems may use checksum, a RFC3339 timestamp, or an incrementing version number.)',
          })
          .exactOptional(),
        mime_type: z
          .string()
          .meta({
            description: 'A string providing the mime-type of the `DrsObject`.',
            examples: ['application/json'],
          })
          .exactOptional(),
        checksums: z
          .array(
            z.object({
              checksum: z
                .string()
                .meta({ description: 'The hex-string encoded checksum for the data' }),
              type: z
                .string()
                .meta({
                  description:
                    "The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://www.iana.org/assignments/named-information/named-information.xhtml#hash-alg[IANA Named Information Hash Algorithm Registry]. Other values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future. Until then, if implementers do choose such an algorithm (e.g. because it's implemented by their storage provider), they SHOULD use an existing standard `type` value such as `md5`, `etag`, `crc32c`, `trunc512`, or `sha1`.",
                  examples: ['sha-256'],
                }),
            }),
          )
          .min(1)
          .meta({
            description:
              'The checksum of the `DrsObject`. At least one checksum must be provided.\nFor blobs, the checksum is computed over the bytes in the blob.\nFor bundles, the checksum is computed over a sorted concatenation of the checksums of its top-level contained objects (not recursive, names not included). The list of checksums is sorted alphabetically (hex-code) before concatenation and a further checksum is performed on the concatenated checksum value.\nFor example, if a bundle contains blobs with the following checksums:\nmd5(blob1) = 72794b6d\nmd5(blob2) = 5e089d29\nThen the checksum of the bundle is:\nmd5( concat( sort( md5(blob1), md5(blob2) ) ) )\n= md5( concat( sort( 72794b6d, 5e089d29 ) ) )\n= md5( concat( 5e089d29, 72794b6d ) )\n= md5( 5e089d2972794b6d )\n= f7a29a04',
          }),
        access_methods: z
          .array(
            z.object({
              type: z
                .enum(['s3', 'gs', 'ftp', 'gsiftp', 'globus', 'htsget', 'https', 'file'])
                .meta({ description: 'Type of the access method.' }),
              access_url: z
                .intersection(
                  Paths1objects1ObjectId1access1AccessIdGetResponses200ContentApplication1jsonSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'An `AccessURL` that can be used to fetch the actual object bytes. Note that at least one of `access_url` and `access_id` must be provided.',
                    }),
                )
                .exactOptional(),
              access_id: z
                .string()
                .meta({
                  description:
                    'An arbitrary string to be passed to the `/access` method to get an `AccessURL`. This string must be unique within the scope of a single object. Note that at least one of `access_url` and `access_id` must be provided.',
                })
                .exactOptional(),
              cloud: z
                .string()
                .meta({
                  description:
                    'Name of the cloud service provider that the object belongs to. If the cloud service is Amazon Web Services, Google Cloud Platform or Azure the values should be `aws`, `gcp`, or `azure` respectively.',
                  examples: ['aws, gcp, or azure'],
                })
                .exactOptional(),
              region: z
                .string()
                .meta({
                  description:
                    'Name of the region in the cloud service provider that the object belongs to.',
                  examples: ['us-east-1'],
                })
                .exactOptional(),
              available: z
                .boolean()
                .meta({
                  description:
                    'Availablity of file in the cloud. This label defines if this file is immediately accessible via DRS. Any delay or requirement of thawing mechanism if the file is in offline/archival storage is classified as false, meaning it is unavailable.',
                  examples: [true],
                })
                .exactOptional(),
              authorizations: z
                .intersection(
                  Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'When `access_id` is provided, `authorizations` provides information about how to authorize the `/access` method.',
                    }),
                )
                .exactOptional(),
            }),
          )
          .min(1)
          .meta({
            description:
              'The list of access methods that can be used to fetch the `DrsObject`.\nRequired for single blobs; optional for bundles.',
          })
          .exactOptional(),
        contents: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'A name declared by the bundle author that must be used when materialising this object, overriding any name directly associated with the object itself. The name must be unique within the containing bundle. This string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
                }),
              id: z
                .string()
                .meta({
                  description:
                    'A DRS identifier of a `DrsObject` (either a single blob or a nested bundle). If this ContentsObject is an object within a nested bundle, then the id is optional. Otherwise, the id is required.',
                })
                .exactOptional(),
              drs_uri: z
                .array(z.string())
                .meta({
                  description:
                    'A list of full DRS identifier URI paths that may be used to obtain the object. These URIs may be external to this DRS instance.',
                  examples: ['drs://drs.example.org/314159'],
                })
                .exactOptional(),
              contents: z
                .array(
                  z.lazy(
                    () =>
                      Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchemaPropertiesContentsItems,
                  ),
                )
                .meta({
                  description:
                    'If this ContentsObject describes a nested bundle and the caller specified "?expand=true" on the request, then this contents array must be present and describe the objects within the nested bundle.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'If not set, this `DrsObject` is a single blob.\nIf set, this `DrsObject` is a bundle containing the listed `ContentsObject` s (some of which may be further nested).',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A human readable description of the `DrsObject`.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description:
              'A list of strings that can be used to find other metadata about this `DrsObject` from external metadata sources. These aliases can be used to represent secondary accession numbers or external GUIDs.',
          })
          .exactOptional(),
      }),
    ),
  postObjectsObjectId: oc
    .route({
      method: 'POST',
      path: '/objects/{object_id}',
      tags: ['Objects'],
      summary: "Get info about a DrsObject through POST'ing a Passport.",
      description:
        'Returns object metadata, and a list of access methods that can be used to fetch object bytes.\nMethod is a POST to accommodate a JWT GA4GH Passport sent in the formData in order to authorize access.',
    })
    .input(
      z.object({
        expand: z
          .boolean()
          .meta({
            description:
              'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
            examples: [false],
          })
          .exactOptional(),
        passports: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
          )
          .meta({
            description:
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          })
          .exactOptional(),
      }),
    ),
  postObjects: oc
    .route({
      method: 'POST',
      path: '/objects',
      tags: ['Objects'],
      summary: 'Get info about multiple DrsObjects with an optional Passport(s).',
      description:
        "Returns an array of object metadata, and a list of access methods that can be used to fetch objects' bytes.  Currently this is limited to use passports (one or more) or a single bearer token, so make sure your bulk request is for objects that all use the same passports/token.",
      successDescription: 'The `DrsObjects` were found successfully',
    })
    .input(
      z.object({
        expand: z.stringbool().exactOptional(),
        passports: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
          )
          .meta({
            description:
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          })
          .exactOptional(),
        bulk_object_ids: z
          .array(z.string())
          .meta({ description: 'An array of ObjectIDs.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        summary: z
          .object({
            requested: z.int().meta({ description: 'Number of items requested.' }).exactOptional(),
            resolved: z.int().meta({ description: 'Number of objects resolved.' }).exactOptional(),
            unresolved: z
              .int()
              .meta({ description: 'Number of objects not resolved.' })
              .exactOptional(),
          })
          .meta({ description: 'A summary of what was resolved.' })
          .exactOptional(),
        unresolved_drs_objects: z
          .array(
            z.object({
              error_code: z.int().exactOptional(),
              object_ids: z.array(z.string()).exactOptional(),
            }),
          )
          .meta({ description: 'Error codes for each unresolved drs objects.' })
          .exactOptional(),
        resolved_drs_object: z
          .array(Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchema)
          .exactOptional(),
      }),
    ),
  getObjectsObjectIdAccessAccessId: oc
    .route({
      method: 'GET',
      path: '/objects/{object_id}/access/{access_id}',
      tags: ['Objects'],
      summary: 'Get a URL for fetching bytes',
      description:
        'Returns a URL that can be used to fetch the bytes of a `DrsObject`.\nThis method only needs to be called when using an `AccessMethod` that contains an `access_id` (e.g., for servers that use signed URLs for fetching object bytes).',
      successDescription: 'The `AccessURL` was found successfully',
    })
    .input(z.object({ access_id: z.string() }))
    .output(
      z.object({
        url: z
          .string()
          .meta({
            description:
              'A fully resolvable URL that can be used to fetch the actual object bytes.',
          }),
        headers: z
          .array(z.string())
          .meta({
            description:
              'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
            examples: ['Authorization: Basic Z2E0Z2g6ZHJz'],
          })
          .exactOptional(),
      }),
    ),
  postObjectsObjectIdAccessAccessId: oc
    .route({
      method: 'POST',
      path: '/objects/{object_id}/access/{access_id}',
      tags: ['Objects'],
      summary: "Get a URL for fetching bytes through POST'ing a Passport",
      description:
        'Returns a URL that can be used to fetch the bytes of a `DrsObject`.\nThis method only needs to be called when using an `AccessMethod` that contains an `access_id` (e.g., for servers that use signed URLs for fetching object bytes).\nMethod is a POST to accommodate a JWT GA4GH Passport sent in the formData in order to authorize access.',
    })
    .input(
      z.object({
        passports: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
          )
          .meta({
            description:
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          })
          .exactOptional(),
      }),
    ),
  postObjectsAccess: oc
    .route({
      method: 'POST',
      path: '/objects/access',
      tags: ['Objects'],
      summary: 'Get URLs for fetching bytes from multiple objects with an optional Passport(s).',
      description:
        'Returns an array of URL objects that can be used to fetch the bytes of multiple `DrsObject`s.\nThis method only needs to be called when using an `AccessMethod` that contains an `access_id` (e.g., for servers that use signed URLs for fetching object bytes).\nCurrently this is limited to use passports (one or more) or a single bearer token, so make sure your bulk request is for objects that all use the same passports/token.',
      successDescription: 'The `AccessURL` was found successfully',
    })
    .input(
      z
        .object({
          passports: z.array(z.string()).exactOptional(),
          bulk_object_access_ids: z
            .array(
              z.object({
                bulk_object_id: z.string().meta({ description: 'DRS object ID' }).exactOptional(),
                bulk_access_ids: z
                  .array(z.string())
                  .meta({ description: 'DRS object access ID' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The object that contains object_id/access_id tuples' }),
    )
    .output(
      z.object({
        summary: z
          .lazy(() => Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary)
          .exactOptional(),
        unresolved_drs_objects: z
          .lazy(
            () =>
              Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
          )
          .exactOptional(),
        resolved_drs_object_access_urls: z
          .array(
            z.object({
              drs_object_id: z.string().exactOptional(),
              drs_access_id: z.string().exactOptional(),
              url: z
                .string()
                .meta({
                  description:
                    'A fully resolvable URL that can be used to fetch the actual object bytes.',
                }),
              headers: z
                .array(z.string())
                .meta({
                  description:
                    'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
                  examples: ['Authorization: Basic Z2E0Z2g6ZHJz'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
}
