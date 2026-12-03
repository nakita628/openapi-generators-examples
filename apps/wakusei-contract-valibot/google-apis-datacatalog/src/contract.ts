import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV1beta1CatalogSearch: oc
    .route({
      method: 'POST',
      path: '/v1beta1/catalog:search',
      tags: ['catalog'],
      description:
        'Searches Data Catalog for multiple resources like entries, tags that match a query. This is a custom method (https://cloud.google.com/apis/design/custom_methods) and does not return the complete resource, only the resource identifier and high level fields. Clients can subsequently call `Get` methods. Note that Data Catalog search queries do not guarantee full recall. Query results that match your query may not be returned, even in subsequent result pages. Also note that results returned (and not returned) can vary across repeated search queries. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orderBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
            ),
          ),
        ),
        scope: v.optional(GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema),
  getV1beta1EntriesLookup: oc
    .route({
      method: 'GET',
      path: '/v1beta1/entries:lookup',
      tags: ['entries'],
      description:
        'Get an entry by target resource name. This method allows clients to use the resource name from the source Google Cloud Platform service to get the Data Catalog Entry.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        linkedResource: v.optional(v.string()),
        sqlResource: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1EntrySchema),
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Gets a policy tag.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Deletes a policy tag. Also deletes all of its descendant policy tags.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(EmptySchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates a policy tag.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        childPolicyTags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. Resource names of child policy tags of this policy tag.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
            ),
          ),
        ),
        parentPolicyTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
  postV1beta1NameRename: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:rename',
      tags: ['projects'],
      description:
        'Renames an enum value in a tag template. The enum values have to be unique within one enum field. Thus, an enum value cannot be renamed with a name used in any other enum value within the same enum field.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        newEnumValueDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema),
  getV1beta1ParentEntries: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/entries',
      tags: ['projects'],
      description: 'Lists entries.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema),
  postV1beta1ParentEntries: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/entries',
      tags: ['projects'],
      description:
        "Creates an entry. Only entries of 'FILESET' type or user-specified type can be created. Users should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project] (https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information). A maximum of 100,000 entries may be created per entry group.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        entryId: v.optional(v.string()),
        bigqueryDateShardedSpec: v.optional(
          GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema,
        ),
        bigqueryTableSpec: v.optional(GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
            ),
          ),
        ),
        gcsFilesetSpec: v.optional(GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema),
        integratedSystem: v.optional(
          v.pipe(
            v.picklist(['INTEGRATED_SYSTEM_UNSPECIFIED', 'BIGQUERY', 'CLOUD_PUBSUB']),
            v.description(
              "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        linkedResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        schema: v.optional(GoogleCloudDatacatalogV1beta1SchemaSchema),
        sourceSystemTimestamps: v.optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
        type: v.optional(
          v.pipe(
            v.picklist(['ENTRY_TYPE_UNSPECIFIED', 'TABLE', 'MODEL', 'DATA_STREAM', 'FILESET']),
            v.description(
              'The type of the entry. Only used for Entries with types in the EntryType enum.',
            ),
          ),
        ),
        usageSignal: v.optional(GoogleCloudDatacatalogV1beta1UsageSignalSchema),
        userSpecifiedSystem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
            ),
          ),
        ),
        userSpecifiedType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1EntrySchema),
  getV1beta1ParentEntryGroups: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/entryGroups',
      tags: ['projects'],
      description: 'Lists entry groups.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema),
  postV1beta1ParentEntryGroups: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/entryGroups',
      tags: ['projects'],
      description:
        'A maximum of 10,000 entry groups may be created per organization across all locations. Users should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project] (https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        entryGroupId: v.optional(v.string()),
        dataCatalogTimestamps: v.optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1EntryGroupSchema),
  postV1beta1ParentFields: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/fields',
      tags: ['projects'],
      description:
        'Creates a field in a tag template. The user should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project](https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tagTemplateFieldId: v.optional(v.string()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description for this field. Defaults to an empty string.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name for this field. Defaults to an empty string.'),
          ),
        ),
        isRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this is a required field. Defaults to false.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
            ),
          ),
        ),
        type: v.optional(GoogleCloudDatacatalogV1beta1FieldTypeSchema),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema),
  getV1beta1ParentPolicyTags: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/policyTags',
      tags: ['projects'],
      description: 'Lists all policy tags in a taxonomy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema),
  postV1beta1ParentPolicyTags: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/policyTags',
      tags: ['projects'],
      description: 'Creates a policy tag in the specified taxonomy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        childPolicyTags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. Resource names of child policy tags of this policy tag.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parentPolicyTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
  postV1beta1ParentTagTemplates: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/tagTemplates',
      tags: ['projects'],
      description:
        'Creates a tag template. The user should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project](https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tagTemplateId: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name for this template. Defaults to an empty string.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagTemplateSchema),
  getV1beta1ParentTags: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/tags',
      tags: ['projects'],
      description: 'Lists tags assigned to an Entry. The columns in the response are lowercased.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListTagsResponseSchema),
  postV1beta1ParentTags: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/tags',
      tags: ['projects'],
      description:
        'Creates a tag on an Entry. Note: The project identified by the `parent` parameter for the [tag](https://cloud.google.com/data-catalog/docs/reference/rest/v1beta1/projects.locations.entryGroups.entries.tags/create#path-parameters) and the [tag template](https://cloud.google.com/data-catalog/docs/reference/rest/v1beta1/projects.locations.tagTemplates/create#path-parameters) used to create the tag must be from the same organization.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        column: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
            ),
          ),
        ),
        template: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
            ),
          ),
        ),
        templateDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The display name of the tag template.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TagSchema),
  getV1beta1ParentTaxonomies: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/taxonomies',
      tags: ['projects'],
      description:
        'Lists all taxonomies in a project in a particular location that the caller has permission to view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema),
  postV1beta1ParentTaxonomies: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/taxonomies',
      tags: ['projects'],
      description: 'Creates a taxonomy in the specified project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activatedPolicyTypes: v.optional(
          v.pipe(
            v.array(v.picklist(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL'])),
            v.description(
              'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        policyTagCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of policy tags contained in this taxonomy.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        service: v.optional(GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema),
        taxonomyTimestamps: v.optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1TaxonomySchema),
  getV1beta1ParentTaxonomiesExport: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/taxonomies:export',
      tags: ['projects'],
      description:
        'Exports all taxonomies and their policy tags in a project. This method generates SerializedTaxonomy protos with nested policy tags that can be used as an input for future ImportTaxonomies calls.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serializedTaxonomies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        taxonomies: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema),
  postV1beta1ParentTaxonomiesImport: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/taxonomies:import',
      tags: ['projects'],
      description:
        'Imports all taxonomies and their policy tags to a project as new taxonomies. This method provides a bulk taxonomy / policy tag creation using nested proto structure.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inlineSource: v.optional(GoogleCloudDatacatalogV1beta1InlineSourceSchema),
      }),
    )
    .output(GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema),
  postV1beta1ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:getIamPolicy',
      tags: ['projects'],
      description: 'Gets the IAM policy for a taxonomy or a policy tag.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        options: v.optional(GetPolicyOptionsSchema),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:setIamPolicy',
      tags: ['projects'],
      description: 'Sets the IAM policy for a taxonomy or a policy tag.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(PolicySchema),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns the permissions that a caller has on the specified taxonomy or policy tag.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
