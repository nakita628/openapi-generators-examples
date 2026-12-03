import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const v1Router = t.router({
  postV1LocationInitialize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string(),
        accessControlMode: z
          .enum([
            'ACL_MODE_UNKNOWN',
            'ACL_MODE_UNIVERSAL_ACCESS',
            'ACL_MODE_DOCUMENT_LEVEL_ACCESS_CONTROL_BYOID',
            'ACL_MODE_DOCUMENT_LEVEL_ACCESS_CONTROL_GCI',
          ])
          .meta({
            description: 'Required. The access control mode for accessing the customer data',
          })
          .exactOptional(),
        databaseType: z
          .enum(['DB_UNKNOWN', 'DB_INFRA_SPANNER', 'DB_CLOUD_SQL_POSTGRES'])
          .meta({ description: 'Required. The type of database used to store customer data' })
          .exactOptional(),
        documentCreatorDefaultRole: z
          .enum([
            'DOCUMENT_CREATOR_DEFAULT_ROLE_UNSPECIFIED',
            'DOCUMENT_ADMIN',
            'DOCUMENT_EDITOR',
            'DOCUMENT_VIEWER',
          ])
          .meta({ description: 'Optional. The default role for the person who create a document.' })
          .exactOptional(),
        kmsKey: z
          .string()
          .meta({
            description:
              'Optional. The KMS key used for CMEK encryption. It is required that the kms key is in the same region as the endpoint. The same key will be used for all provisioned resources, if encryption is available. If the kms_key is left empty, no encryption will be enforced.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        context: z
          .string()
          .meta({
            description:
              'This is a freeform field. Example contexts can be "sales," "engineering," "real estate," "accounting," etc. The context can be supplied during search requests.',
          })
          .exactOptional(),
        synonyms: z
          .array(GoogleCloudContentwarehouseV1SynonymSetSynonymSchema)
          .meta({ description: 'List of Synonyms for the context.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the end user, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the end user, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLock: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        collectionId: z
          .string()
          .meta({ description: 'The collection the document connects to.' })
          .exactOptional(),
        lockingUser: GoogleCloudContentwarehouseV1UserInfoSchema.meta({
          description: 'The user information who locks the document.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocumentLinks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        documentLink: GoogleCloudContentwarehouseV1DocumentLinkSchema.meta({
          description:
            'Required. Document links associated with the source documents (source_document_id).',
        }).exactOptional(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the document creator, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDocumentSchemas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocumentSchemas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the document schema is created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Schema description.' }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. Name of the schema given by the user. Must be unique per project.',
          })
          .exactOptional(),
        documentIsFolder: z
          .boolean()
          .meta({
            description:
              'Document Type, true refers the document is a folder, otherwise it is a typical document.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the document schema. Format: projects/{project_number}/locations/{location}/documentSchemas/{document_schema_id}. The name is ignored when creating a document schema.',
          })
          .exactOptional(),
        propertyDefinitions: z
          .array(GoogleCloudContentwarehouseV1PropertyDefinitionSchema)
          .meta({ description: 'Document details.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the document schema is last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocuments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        cloudAiDocumentOption: GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema.meta({
          description:
            'Request Option for processing Cloud AI Document in Document Warehouse. This field offers limited support for mapping entities from Cloud AI Document to Warehouse Document. Please consult with product team before using this field and other available options.',
        }).exactOptional(),
        createMask: z
          .string()
          .meta({
            description:
              'Field mask for creating Document fields. If mask path is empty, it means all fields are masked. For the `FieldMask` definition, see https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#fieldmask.',
          })
          .exactOptional(),
        document: GoogleCloudContentwarehouseV1DocumentSchema.meta({
          description: 'Required. The document to create.',
        }).exactOptional(),
        policy: GoogleIamV1PolicySchema.meta({
          description:
            'Default document policy during creation. This refers to an Identity and Access (IAM) policy, which specifies access controls for the Document. Conditions defined in the policy will be ignored.',
        }).exactOptional(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the end user, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1CreateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocumentsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        documentQuery: GoogleCloudContentwarehouseV1DocumentQuerySchema.meta({
          description: 'Query used to search against documents (keyword, filters, etc.).',
        }).exactOptional(),
        histogramQueries: z
          .array(GoogleCloudContentwarehouseV1HistogramQuerySchema)
          .meta({
            description:
              "An expression specifying a histogram request against matching documents. Expression syntax is an aggregation function call with histogram facets and other options. The following aggregation functions are supported: * `count(string_histogram_facet)`: Count the number of matching entities for each distinct attribute value. Data types: * Histogram facet (aka filterable properties): Facet names with format <schema id>.<facet>. Facets will have the format of: `a-zA-Z`. If the facet is a child facet, then the parent hierarchy needs to be specified separated by dots in the prefix after the schema id. Thus, the format for a multi- level facet is: <schema id>.<parent facet name>. <child facet name>. Example: schema123.root_parent_facet.middle_facet.child_facet * DocumentSchemaId: (with no schema id prefix) to get histograms for each document type (returns the schema id path, e.g. projects/12345/locations/us-west/documentSchemas/abc123). Example expression: * Document type counts: count('DocumentSchemaId') * For schema id, abc123, get the counts for MORTGAGE_TYPE: count('abc123.MORTGAGE_TYPE')",
          })
          .exactOptional(),
        offset: z
          .int32()
          .meta({
            description:
              'An integer that specifies the current offset (that is, starting result location, amongst the documents deemed by the API as relevant) in search results. This field is only considered if page_token is unset. The maximum allowed value is 5000. Otherwise an error is thrown. For example, 0 means to return results starting from the first matching document, and 10 means to return from the 11th document. This can be used for pagination, (for example, pageSize = 10 and offset = 10 means to return from the second page).',
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({
            description:
              'The criteria determining how search results are sorted. For non-empty query, default is `"relevance desc"`. For empty query, default is `"upload_date desc"`. Supported options are: * `"relevance desc"`: By relevance descending, as determined by the API algorithms. * `"upload_date desc"`: By upload date descending. * `"upload_date"`: By upload date ascending. * `"update_date desc"`: By last updated date descending. * `"update_date"`: By last updated date ascending. * `"retrieval_importance desc"`: By retrieval importance of properties descending. This feature is still under development, please do not use unless otherwise instructed to do so.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'A limit on the number of documents returned in the search results. Increasing this value above the default value of 10 can increase search response time. The value can be between 1 and 100.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'The token specifying the current offset within search results. See SearchDocumentsResponse.next_page_token for an explanation of how to obtain the next set of query results.',
          })
          .exactOptional(),
        qaSizeLimit: z
          .int32()
          .meta({
            description:
              'Experimental, do not use. The limit on the number of documents returned for the question-answering feature. To enable the question-answering feature, set [DocumentQuery].is_nl_query to true.',
          })
          .exactOptional(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the end user, used to enforce access control and improve the search quality of the service.',
        }).exactOptional(),
        requireTotalSize: z
          .boolean()
          .meta({
            description:
              'Controls if the search document request requires the return of a total size of matched documents. See SearchDocumentsResponse.total_size. Enabling this flag may adversely impact performance. Hint: If this is used with pagination, set this flag on the initial query but set this to false on subsequent page calls (keep the total count locally). Defaults to false.',
          })
          .exactOptional(),
        totalResultSize: z
          .enum(['TOTAL_RESULT_SIZE_UNSPECIFIED', 'ESTIMATED_SIZE', 'ACTUAL_SIZE'])
          .meta({
            description:
              'Controls if the search document request requires the return of a total size of matched documents. See SearchDocumentsResponse.total_size.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLinkedSources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z
          .int32()
          .meta({
            description:
              'The maximum number of document-links to return. The service may return fewer than this value. If unspecified, at most 50 document-links will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'A page token, received from a previous `ListLinkedSources` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListLinkedSources` must match the call that provided the page token.',
          })
          .exactOptional(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the document creator, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLinkedTargets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the document creator, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuleSets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRuleSets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        description: z
          .string()
          .meta({ description: 'Short description of the rule-set.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the rule set. Managed internally. Format: projects/{project_number}/locations/{location}/ruleSet/{rule_set_id}. The name is ignored when creating a rule set.',
          })
          .exactOptional(),
        rules: z
          .array(GoogleCloudContentwarehouseV1RuleSchema)
          .meta({ description: 'List of rules given by the customer.' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'Source of the rules i.e., customer name.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1RuleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSynonymSets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSynonymSets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        context: z
          .string()
          .meta({
            description:
              'This is a freeform field. Example contexts can be "sales," "engineering," "real estate," "accounting," etc. The context can be supplied during search requests.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the SynonymSet This is mandatory for google.api.resource. Format: projects/{project_number}/locations/{location}/synonymSets/{context}.',
          })
          .exactOptional(),
        synonyms: z
          .array(GoogleCloudContentwarehouseV1SynonymSetSynonymSchema)
          .meta({ description: 'List of Synonyms for the context.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceFetchAcl: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        projectOwner: z
          .boolean()
          .meta({
            description:
              'For Get Project ACL only. Authorization check for end user will be ignored when project_owner=true.',
          })
          .exactOptional(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the end user, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1FetchAclResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetAcl: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: GoogleIamV1PolicySchema.meta({
          description:
            'Required. REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. This refers to an Identity and Access (IAM) policy, which specifies access controls for the Document. You can set ACL with condition for projects only. Supported operators are: `=`, `!=`, `<`, `<=`, `>`, and `>=` where the left of the operator is `DocumentSchemaId` or property name and the right of the operator is a number or a quoted string. You must escape backslash (\\\\) and quote (\\") characters. Boolean expressions (AND/OR) are supported up to 3 levels of nesting (for example, "((A AND B AND C) OR D) AND E"), a maximum of 10 comparisons are allowed in the expression. The expression must be < 6000 bytes in length. Sample condition: `"DocumentSchemaId = \\"some schema id\\" OR SchemaId.floatPropertyName >= 10"`',
        }).exactOptional(),
        projectOwner: z
          .boolean()
          .meta({
            description:
              'For Set Project ACL only. Authorization check for end user will be ignored when project_owner=true.',
          })
          .exactOptional(),
        requestMetadata: GoogleCloudContentwarehouseV1RequestMetadataSchema.meta({
          description:
            'The meta information collected about the end user, used to enforce access control for the service.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SetAclResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
