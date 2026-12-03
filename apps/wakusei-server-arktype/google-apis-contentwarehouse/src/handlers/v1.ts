import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema,
  GoogleCloudContentwarehouseV1CreateDocumentResponseSchema,
  GoogleCloudContentwarehouseV1DocumentLinkSchema,
  GoogleCloudContentwarehouseV1DocumentQuerySchema,
  GoogleCloudContentwarehouseV1DocumentSchema,
  GoogleCloudContentwarehouseV1DocumentSchemaSchema,
  GoogleCloudContentwarehouseV1FetchAclResponseSchema,
  GoogleCloudContentwarehouseV1HistogramQuerySchema,
  GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema,
  GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema,
  GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema,
  GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema,
  GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema,
  GoogleCloudContentwarehouseV1PropertyDefinitionSchema,
  GoogleCloudContentwarehouseV1RequestMetadataSchema,
  GoogleCloudContentwarehouseV1RuleSchema,
  GoogleCloudContentwarehouseV1RuleSetSchema,
  GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema,
  GoogleCloudContentwarehouseV1SetAclResponseSchema,
  GoogleCloudContentwarehouseV1SynonymSetSchema,
  GoogleCloudContentwarehouseV1SynonymSetSynonymSchema,
  GoogleCloudContentwarehouseV1UserInfoSchema,
  GoogleIamV1PolicySchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const postV1LocationInitialize = os
  .route({
    method: 'POST',
    path: '/v1/{location}:initialize',
    tags: ['projects'],
    description: 'Provisions resources for given tenant project. Returns a long running operation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'accessControlMode?': type(
        "'ACL_MODE_UNKNOWN' | 'ACL_MODE_UNIVERSAL_ACCESS' | 'ACL_MODE_DOCUMENT_LEVEL_ACCESS_CONTROL_BYOID' | 'ACL_MODE_DOCUMENT_LEVEL_ACCESS_CONTROL_GCI'",
      ).describe('Required. The access control mode for accessing the customer data'),
      'databaseType?': type("'DB_UNKNOWN' | 'DB_INFRA_SPANNER' | 'DB_CLOUD_SQL_POSTGRES'").describe(
        'Required. The type of database used to store customer data',
      ),
      'documentCreatorDefaultRole?': type(
        "'DOCUMENT_CREATOR_DEFAULT_ROLE_UNSPECIFIED' | 'DOCUMENT_ADMIN' | 'DOCUMENT_EDITOR' | 'DOCUMENT_VIEWER'",
      ).describe('Optional. The default role for the person who create a document.'),
      'kmsKey?': type('string').describe(
        'Optional. The KMS key used for CMEK encryption. It is required that the kms key is in the same region as the endpoint. The same key will be used for all provisioned resources, if encryption is available. If the kms_key is left empty, no encryption will be enforced.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Gets a SynonymSet for a particular context. Throws a NOT_FOUND exception if the Synonymset does not exist',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Deletes a SynonymSet for a given context. Throws a NOT_FOUND exception if the SynonymSet is not found.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Remove the existing SynonymSet for the context and replaces it with a new one. Throws a NOT_FOUND exception if the SynonymSet is not found.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'context?': type('string').describe(
        'This is a freeform field. Example contexts can be "sales," "engineering," "real estate," "accounting," etc. The context can be supplied during search requests.',
      ),
      'synonyms?': type(GoogleCloudContentwarehouseV1SynonymSetSynonymSchema)
        .array()
        .describe('List of Synonyms for the context.'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameDelete = os
  .route({
    method: 'POST',
    path: '/v1/{name}:delete',
    tags: ['projects'],
    description: 'Deletes a document. Returns NOT_FOUND if the document does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameGet = os
  .route({
    method: 'POST',
    path: '/v1/{name}:get',
    tags: ['projects'],
    description: 'Gets a document. Returns NOT_FOUND if the document does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLock = os
  .route({
    method: 'POST',
    path: '/v1/{name}:lock',
    tags: ['projects'],
    description: 'Lock the document so the document cannot be updated by other users.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'collectionId?': type('string').describe('The collection the document connects to.'),
      'lockingUser?': GoogleCloudContentwarehouseV1UserInfoSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDocumentLinks = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/documentLinks',
    tags: ['projects'],
    description: 'Create a link between a source document and a target document.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'documentLink?': GoogleCloudContentwarehouseV1DocumentLinkSchema,
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1DocumentLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDocumentSchemas = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/documentSchemas',
    tags: ['projects'],
    description: 'Lists document schemas.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDocumentSchemas = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/documentSchemas',
    tags: ['projects'],
    description: 'Creates a document schema.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time when the document schema is created.',
      ),
      'description?': type('string').describe('Schema description.'),
      'displayName?': type('string').describe(
        'Required. Name of the schema given by the user. Must be unique per project.',
      ),
      'documentIsFolder?': type('boolean').describe(
        'Document Type, true refers the document is a folder, otherwise it is a typical document.',
      ),
      'name?': type('string').describe(
        'The resource name of the document schema. Format: projects/{project_number}/locations/{location}/documentSchemas/{document_schema_id}. The name is ignored when creating a document schema.',
      ),
      'propertyDefinitions?': type(GoogleCloudContentwarehouseV1PropertyDefinitionSchema)
        .array()
        .describe('Document details.'),
      'updateTime?': type('string').describe(
        'Output only. The time when the document schema is last updated.',
      ),
    }),
  )
  .output(GoogleCloudContentwarehouseV1DocumentSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDocuments = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/documents',
    tags: ['projects'],
    description: 'Creates a document.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'cloudAiDocumentOption?': GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema,
      'createMask?': type('string').describe(
        'Field mask for creating Document fields. If mask path is empty, it means all fields are masked. For the `FieldMask` definition, see https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#fieldmask.',
      ),
      'document?': GoogleCloudContentwarehouseV1DocumentSchema,
      'policy?': GoogleIamV1PolicySchema,
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1CreateDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDocumentsSearch = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/documents:search',
    tags: ['projects'],
    description:
      'Searches for documents using provided SearchDocumentsRequest. This call only returns documents that the caller has permission to search against.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'documentQuery?': GoogleCloudContentwarehouseV1DocumentQuerySchema,
      'histogramQueries?': type(GoogleCloudContentwarehouseV1HistogramQuerySchema)
        .array()
        .describe(
          "An expression specifying a histogram request against matching documents. Expression syntax is an aggregation function call with histogram facets and other options. The following aggregation functions are supported: * `count(string_histogram_facet)`: Count the number of matching entities for each distinct attribute value. Data types: * Histogram facet (aka filterable properties): Facet names with format <schema id>.<facet>. Facets will have the format of: `a-zA-Z`. If the facet is a child facet, then the parent hierarchy needs to be specified separated by dots in the prefix after the schema id. Thus, the format for a multi- level facet is: <schema id>.<parent facet name>. <child facet name>. Example: schema123.root_parent_facet.middle_facet.child_facet * DocumentSchemaId: (with no schema id prefix) to get histograms for each document type (returns the schema id path, e.g. projects/12345/locations/us-west/documentSchemas/abc123). Example expression: * Document type counts: count('DocumentSchemaId') * For schema id, abc123, get the counts for MORTGAGE_TYPE: count('abc123.MORTGAGE_TYPE')",
        ),
      'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'An integer that specifies the current offset (that is, starting result location, amongst the documents deemed by the API as relevant) in search results. This field is only considered if page_token is unset. The maximum allowed value is 5000. Otherwise an error is thrown. For example, 0 means to return results starting from the first matching document, and 10 means to return from the 11th document. This can be used for pagination, (for example, pageSize = 10 and offset = 10 means to return from the second page).',
      ),
      'orderBy?': type('string').describe(
        'The criteria determining how search results are sorted. For non-empty query, default is `"relevance desc"`. For empty query, default is `"upload_date desc"`. Supported options are: * `"relevance desc"`: By relevance descending, as determined by the API algorithms. * `"upload_date desc"`: By upload date descending. * `"upload_date"`: By upload date ascending. * `"update_date desc"`: By last updated date descending. * `"update_date"`: By last updated date ascending. * `"retrieval_importance desc"`: By retrieval importance of properties descending. This feature is still under development, please do not use unless otherwise instructed to do so.',
      ),
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'A limit on the number of documents returned in the search results. Increasing this value above the default value of 10 can increase search response time. The value can be between 1 and 100.',
      ),
      'pageToken?': type('string').describe(
        'The token specifying the current offset within search results. See SearchDocumentsResponse.next_page_token for an explanation of how to obtain the next set of query results.',
      ),
      'qaSizeLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Experimental, do not use. The limit on the number of documents returned for the question-answering feature. To enable the question-answering feature, set [DocumentQuery].is_nl_query to true.',
      ),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
      'requireTotalSize?': type('boolean').describe(
        'Controls if the search document request requires the return of a total size of matched documents. See SearchDocumentsResponse.total_size. Enabling this flag may adversely impact performance. Hint: If this is used with pagination, set this flag on the initial query but set this to false on subsequent page calls (keep the total count locally). Defaults to false.',
      ),
      'totalResultSize?': type(
        "'TOTAL_RESULT_SIZE_UNSPECIFIED' | 'ESTIMATED_SIZE' | 'ACTUAL_SIZE'",
      ).describe(
        'Controls if the search document request requires the return of a total size of matched documents. See SearchDocumentsResponse.total_size.',
      ),
    }),
  )
  .output(GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentLinkedSources = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/linkedSources',
    tags: ['projects'],
    description: 'Return all source document-links from the document.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The maximum number of document-links to return. The service may return fewer than this value. If unspecified, at most 50 document-links will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
      ),
      'pageToken?': type('string').describe(
        'A page token, received from a previous `ListLinkedSources` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListLinkedSources` must match the call that provided the page token.',
      ),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentLinkedTargets = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/linkedTargets',
    tags: ['projects'],
    description: 'Return all target document-links from the document.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRuleSets = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/ruleSets',
    tags: ['projects'],
    description: 'Lists rulesets.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentRuleSets = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/ruleSets',
    tags: ['projects'],
    description: 'Creates a ruleset.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'description?': type('string').describe('Short description of the rule-set.'),
      'name?': type('string').describe(
        'The resource name of the rule set. Managed internally. Format: projects/{project_number}/locations/{location}/ruleSet/{rule_set_id}. The name is ignored when creating a rule set.',
      ),
      'rules?': type(GoogleCloudContentwarehouseV1RuleSchema)
        .array()
        .describe('List of rules given by the customer.'),
      'source?': type('string').describe('Source of the rules i.e., customer name.'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1RuleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentSynonymSets = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/synonymSets',
    tags: ['projects'],
    description: 'Returns all SynonymSets (for all contexts) for the specified location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentSynonymSets = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/synonymSets',
    tags: ['projects'],
    description:
      'Creates a SynonymSet for a single context. Throws an ALREADY_EXISTS exception if a synonymset already exists for the context.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'context?': type('string').describe(
        'This is a freeform field. Example contexts can be "sales," "engineering," "real estate," "accounting," etc. The context can be supplied during search requests.',
      ),
      'name?': type('string').describe(
        'The resource name of the SynonymSet This is mandatory for google.api.resource. Format: projects/{project_number}/locations/{location}/synonymSets/{context}.',
      ),
      'synonyms?': type(GoogleCloudContentwarehouseV1SynonymSetSynonymSchema)
        .array()
        .describe('List of Synonyms for the context.'),
    }),
  )
  .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceFetchAcl = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:fetchAcl',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns NOT_FOUND error if the resource does not exist. Returns an empty policy if the resource exists but does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projectOwner?': type('boolean').describe(
        'For Get Project ACL only. Authorization check for end user will be ignored when project_owner=true.',
      ),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1FetchAclResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceSetAcl = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:setAcl',
    tags: ['projects'],
    description: 'Sets the access control policy for a resource. Replaces any existing policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': GoogleIamV1PolicySchema,
      'projectOwner?': type('boolean').describe(
        'For Set Project ACL only. Authorization check for end user will be ignored when project_owner=true.',
      ),
      'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema,
    }),
  )
  .output(GoogleCloudContentwarehouseV1SetAclResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
