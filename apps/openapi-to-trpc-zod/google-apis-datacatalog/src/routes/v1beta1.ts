import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  GetPolicyOptionsSchema,
  GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema,
  GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema,
  GoogleCloudDatacatalogV1beta1EntryGroupSchema,
  GoogleCloudDatacatalogV1beta1EntrySchema,
  GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema,
  GoogleCloudDatacatalogV1beta1FieldTypeSchema,
  GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema,
  GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema,
  GoogleCloudDatacatalogV1beta1InlineSourceSchema,
  GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema,
  GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema,
  GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema,
  GoogleCloudDatacatalogV1beta1ListTagsResponseSchema,
  GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema,
  GoogleCloudDatacatalogV1beta1PolicyTagSchema,
  GoogleCloudDatacatalogV1beta1SchemaSchema,
  GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema,
  GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema,
  GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
  GoogleCloudDatacatalogV1beta1TagSchema,
  GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
  GoogleCloudDatacatalogV1beta1TagTemplateSchema,
  GoogleCloudDatacatalogV1beta1TaxonomySchema,
  GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema,
  GoogleCloudDatacatalogV1beta1UsageSignalSchema,
  PolicySchema,
  TestIamPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  postV1beta1CatalogSearch: t.procedure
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
        orderBy: z
          .string()
          .meta({
            description:
              'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
          })
          .exactOptional(),
        scope: GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema.meta({
          description:
            'Required. The scope of this search request. A `scope` that has empty `include_org_ids`, `include_project_ids` AND false `include_gcp_public_datasets` is considered invalid. Data Catalog will return an error in such a case.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1EntriesLookup: t.procedure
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
        linkedResource: z.string().exactOptional(),
        sqlResource: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1EntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Name: t.procedure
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
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1PolicyTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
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
        force: z.boolean().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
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
        updateMask: z.string().exactOptional(),
        childPolicyTags: z
          .array(z.string())
          .meta({
            description: 'Output only. Resource names of child policy tags of this policy tag.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
          })
          .exactOptional(),
        parentPolicyTag: z
          .string()
          .meta({
            description:
              'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1PolicyTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRename: t.procedure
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
        newEnumValueDisplayName: z
          .string()
          .meta({
            description:
              'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentEntries: t.procedure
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
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentEntries: t.procedure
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
        entryId: z.string().exactOptional(),
        bigqueryDateShardedSpec: GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema.meta({
          description:
            'Specification for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding.',
        }).exactOptional(),
        bigqueryTableSpec: GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema.meta({
          description:
            'Specification that applies to a BigQuery table. This is only valid on entries of type `TABLE`.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
          })
          .exactOptional(),
        gcsFilesetSpec: GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema.meta({
          description:
            'Specification that applies to a Cloud Storage fileset. This is only valid on entries of type FILESET.',
        }).exactOptional(),
        integratedSystem: z
          .enum(['INTEGRATED_SYSTEM_UNSPECIFIED', 'BIGQUERY', 'CLOUD_PUBSUB'])
          .meta({
            description:
              "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
            readOnly: true,
          })
          .exactOptional(),
        linkedResource: z
          .string()
          .meta({
            description:
              'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
            readOnly: true,
          })
          .exactOptional(),
        schema: GoogleCloudDatacatalogV1beta1SchemaSchema.meta({
          description: 'Schema of the entry. An entry might not have any schema attached to it.',
        }).exactOptional(),
        sourceSystemTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
          description:
            'Output only. Timestamps about the underlying resource, not about this Data Catalog entry. Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty timestamp.',
          readOnly: true,
        }).exactOptional(),
        type: z
          .enum(['ENTRY_TYPE_UNSPECIFIED', 'TABLE', 'MODEL', 'DATA_STREAM', 'FILESET'])
          .meta({
            description:
              'The type of the entry. Only used for Entries with types in the EntryType enum.',
          })
          .exactOptional(),
        usageSignal: GoogleCloudDatacatalogV1beta1UsageSignalSchema.meta({
          description: 'Output only. Statistics on the usage level of the resource.',
          readOnly: true,
        }).exactOptional(),
        userSpecifiedSystem: z
          .string()
          .meta({
            description:
              "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
          })
          .exactOptional(),
        userSpecifiedType: z
          .string()
          .meta({
            description:
              'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1EntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentEntryGroups: t.procedure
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
    .output(GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentEntryGroups: t.procedure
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
        entryGroupId: z.string().exactOptional(),
        dataCatalogTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
          description:
            'Output only. Timestamps about this EntryGroup. Default value is empty timestamps.',
          readOnly: true,
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1EntryGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentFields: t.procedure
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
        tagTemplateFieldId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description for this field. Defaults to an empty string.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name for this field. Defaults to an empty string.' })
          .exactOptional(),
        isRequired: z
          .boolean()
          .meta({ description: 'Whether this is a required field. Defaults to false.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
            readOnly: true,
          })
          .exactOptional(),
        order: z
          .int32()
          .meta({
            description:
              'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
          })
          .exactOptional(),
        type: GoogleCloudDatacatalogV1beta1FieldTypeSchema.meta({
          description: 'Required. The type of value this tag field can contain.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentPolicyTags: t.procedure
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
    .output(GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentPolicyTags: t.procedure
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
        childPolicyTags: z
          .array(z.string())
          .meta({
            description: 'Output only. Resource names of child policy tags of this policy tag.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
            readOnly: true,
          })
          .exactOptional(),
        parentPolicyTag: z
          .string()
          .meta({
            description:
              'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1PolicyTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentTagTemplates: t.procedure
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
        tagTemplateId: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name for this template. Defaults to an empty string.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentTags: t.procedure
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
    .output(GoogleCloudDatacatalogV1beta1ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentTags: t.procedure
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
        column: z
          .string()
          .meta({
            description:
              'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
          })
          .exactOptional(),
        template: z
          .string()
          .meta({
            description:
              'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
          })
          .exactOptional(),
        templateDisplayName: z
          .string()
          .meta({
            description: 'Output only. The display name of the tag template.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentTaxonomies: t.procedure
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
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentTaxonomies: t.procedure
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
        activatedPolicyTypes: z
          .array(z.enum(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL']))
          .meta({
            description:
              'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
            readOnly: true,
          })
          .exactOptional(),
        policyTagCount: z
          .int32()
          .meta({
            description: 'Output only. Number of policy tags contained in this taxonomy.',
            readOnly: true,
          })
          .exactOptional(),
        service: GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema.meta({
          description:
            "Output only. Identity of the service which owns the Taxonomy. This field is only populated when the taxonomy is created by a Google Cloud service. Currently only 'DATAPLEX' is supported.",
          readOnly: true,
        }).exactOptional(),
        taxonomyTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
          description:
            'Output only. Timestamps about this taxonomy. Only create_time and update_time are used.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentTaxonomiesExport: t.procedure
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
        serializedTaxonomies: z.boolean().exactOptional(),
        taxonomies: z.array(z.string()).exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentTaxonomiesImport: t.procedure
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
        inlineSource: GoogleCloudDatacatalogV1beta1InlineSourceSchema.meta({
          description: 'Inline source used for taxonomies to be imported.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceGetIamPolicy: t.procedure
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
        options: GetPolicyOptionsSchema.meta({
          description:
            'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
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
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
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
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
