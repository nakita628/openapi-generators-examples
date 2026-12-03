import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GetPolicyOptionsSchema,
  LienSchema,
  ListEffectiveTagsResponseSchema,
  ListFoldersResponseSchema,
  ListLiensResponseSchema,
  ListProjectsResponseSchema,
  ListTagBindingsResponseSchema,
  ListTagHoldsResponseSchema,
  ListTagKeysResponseSchema,
  ListTagValuesResponseSchema,
  OperationSchema,
  PolicySchema,
  SearchFoldersResponseSchema,
  SearchOrganizationsResponseSchema,
  SearchProjectsResponseSchema,
  TagKeySchema,
  TagValueSchema,
  TestIamPermissionsResponseSchema,
} from './components'

export const contract = {
  getV3EffectiveTags: oc
    .route({
      method: 'GET',
      path: '/v3/effectiveTags',
      tags: ['effectiveTags'],
      description:
        'Return a list of effective tags for the given Google Cloud resource, as specified in `parent`.',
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListEffectiveTagsResponseSchema),
  getV3Folders: oc
    .route({
      method: 'GET',
      path: '/v3/folders',
      tags: ['folders'],
      description:
        'Lists the folders that are direct descendants of supplied parent resource. `list()` provides a strongly consistent view of the folders underneath the specified parent resource. `list()` returns folders sorted based upon the (ascending) lexical ordering of their display_name. The caller must have `resourcemanager.folders.list` permission on the identified parent.',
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
        parent: v.optional(v.string()),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListFoldersResponseSchema),
  postV3Folders: oc
    .route({
      method: 'POST',
      path: '/v3/folders',
      tags: ['folders'],
      description:
        "Creates a folder in the resource hierarchy. Returns an `Operation` which can be used to track the progress of the folder creation workflow. Upon success, the `Operation.response` field will be populated with the created Folder. In order to succeed, the addition of this new folder must not violate the folder naming, height, or fanout constraints. + The folder's `display_name` must be distinct from all other folders that share its parent. + The addition of the folder must not cause the active folder hierarchy to exceed a height of 10. Note, the full active + deleted folder hierarchy is allowed to reach a height of 20; this provides additional headroom when moving folders that contain deleted folders. + The addition of the folder must not cause the total number of folders under its parent to exceed 300. If the operation fails due to a folder constraint violation, some errors may be returned by the `CreateFolder` request, with status code `FAILED_PRECONDITION` and an error description. Other folder constraint violations will be communicated in the `Operation`, with the specific `PreconditionFailure` returned in the details list in the `Operation.error` field. The caller must have `resourcemanager.folders.create` permission on the identified parent.",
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
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp when the folder was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp when the folder was requested to be deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The folder's display name. A folder's display name must be unique amongst its siblings. For example, no two folders with the same parent can share the same display name. The display name must start and end with a letter or digit, may contain letters, digits, spaces, hyphens and underscores and can be no longer than 30 characters. This is captured by the regular expression: `[\\p{L}\\p{N}]([\\p{L}\\p{N}_- ]{0,28}[\\p{L}\\p{N}])?`.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A checksum computed by the server based on the current value of the folder resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the folder. Its format is `folders/{folder_id}`, for example: "folders/1234".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The folder's parent's resource name. Updates to the folder's parent must be performed using MoveFolder.",
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETE_REQUESTED']),
            v.description(
              'Output only. The lifecycle state of the folder. Updates to the state must be performed using DeleteFolder and UndeleteFolder.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp when the folder was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV3FoldersSearch: oc
    .route({
      method: 'GET',
      path: '/v3/folders:search',
      tags: ['folders'],
      description:
        'Search for folders that match specific filter criteria. `search()` provides an eventually consistent view of the folders a user has access to which meet the specified filter criteria. This will only return folders on which the caller has the permission `resourcemanager.folders.get`.',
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
        query: v.optional(v.string()),
      }),
    )
    .output(SearchFoldersResponseSchema),
  getV3Liens: oc
    .route({
      method: 'GET',
      path: '/v3/liens',
      tags: ['liens'],
      description:
        'List all Liens applied to the `parent` resource. Callers of this method will require permission on the `parent` resource. For example, a Lien with a `parent` of `projects/1234` requires permission `resourcemanager.projects.get`.',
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListLiensResponseSchema),
  postV3Liens: oc
    .route({
      method: 'POST',
      path: '/v3/liens',
      tags: ['liens'],
      description:
        'Create a Lien which applies to the resource denoted by the `parent` field. Callers of this method will require permission on the `parent` resource. For example, applying to `projects/1234` requires permission `resourcemanager.projects.updateLiens`. NOTE: Some resources may limit the number of Liens which may be applied.',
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
        createTime: v.optional(
          v.pipe(v.string(), v.description('The creation time of this Lien.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A system-generated unique identifier for this Lien. Example: `liens/1234abcd`',
            ),
          ),
        ),
        origin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A stable, user-visible/meaningful string identifying the origin of the Lien, intended to be inspected programmatically. Maximum length of 200 characters. Example: 'compute.googleapis.com'",
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A reference to the resource this Lien is attached to. The server will validate the parent against those for which Liens are supported. Example: `projects/1234`',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Concise user-visible strings indicating why an action cannot be performed on a resource. Maximum length of 200 characters. Example: 'Holds production API key'",
            ),
          ),
        ),
        restrictions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The types of operations which should be blocked as a result of this Lien. Each value should correspond to an IAM permission. The server will validate the permissions against those for which Liens are supported. An empty list is meaningless and will be rejected. Example: ['resourcemanager.projects.delete']",
            ),
          ),
        ),
      }),
    )
    .output(LienSchema),
  getV3OrganizationsSearch: oc
    .route({
      method: 'GET',
      path: '/v3/organizations:search',
      tags: ['organizations'],
      description:
        'Searches organization resources that are visible to the user and satisfy the specified filter. This method returns organizations in an unspecified order. New organizations do not necessarily appear at the end of the results, and may take a small amount of time to appear. Search will only return organizations on which the user has the permission `resourcemanager.organizations.get` or has super admin privileges.',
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
        query: v.optional(v.string()),
      }),
    )
    .output(SearchOrganizationsResponseSchema),
  getV3Projects: oc
    .route({
      method: 'GET',
      path: '/v3/projects',
      tags: ['projects'],
      description:
        'Lists projects that are direct children of the specified folder or organization resource. `list()` provides a strongly consistent view of the projects underneath the specified parent resource. `list()` returns projects sorted based upon the (ascending) lexical ordering of their `display_name`. The caller must have `resourcemanager.projects.list` permission on the identified parent.',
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
        parent: v.optional(v.string()),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListProjectsResponseSchema),
  postV3Projects: oc
    .route({
      method: 'POST',
      path: '/v3/projects',
      tags: ['projects'],
      description:
        'Request that a new project be created. The result is an `Operation` which can be used to track the creation process. This process usually takes a few seconds, but can sometimes take much longer. The tracking `Operation` is automatically deleted after a few hours, so there is no need to call `DeleteOperation`.',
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
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which this resource was requested for deletion.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A user-assigned display name of the project. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Project`',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A checksum computed by the server based on the current value of the Project resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels associated with this project. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: \\[a-z\\](\\[-a-z0-9\\]*\\[a-z0-9\\])?. Label values must be between 0 and 63 characters long and must conform to the regular expression (\\[a-z\\](\\[-a-z0-9\\]*\\[a-z0-9\\])?)?. No more than 64 labels can be associated with a given resource. Clients should store labels in a representation such as JSON that does not depend on specific characters being disallowed. Example: `"myBusinessDimension" : "businessValue"`',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique resource name of the project. It is an int64 generated number prefixed by "projects/". Example: `projects/415104041262`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A reference to a parent Resource. eg., `organizations/123` or `folders/876`.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique, user-assigned id of the project. It must be 6 to 30 lowercase ASCII letters, digits, or hyphens. It must start with a letter. Trailing hyphens are prohibited. Example: `tokyo-rain-123`',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETE_REQUESTED']),
            v.description('Output only. The project lifecycle state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The most recent time this resource was modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV3ProjectsSearch: oc
    .route({
      method: 'GET',
      path: '/v3/projects:search',
      tags: ['projects'],
      description:
        'Search for projects that the caller has the `resourcemanager.projects.get` permission on, and also satisfy the specified query. This method returns projects in an unspecified order. This method is eventually consistent with project mutations; this means that a newly created project may not appear in the results or recent updates to an existing project may not be reflected in the results. To retrieve the latest state of a project, use the GetProject method.',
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
        query: v.optional(v.string()),
      }),
    )
    .output(SearchProjectsResponseSchema),
  getV3TagBindings: oc
    .route({
      method: 'GET',
      path: '/v3/tagBindings',
      tags: ['tagBindings'],
      description:
        'Lists the TagBindings for the given Google Cloud resource, as specified with `parent`. NOTE: The `parent` field is expected to be a full resource name: https://cloud.google.com/apis/design/resource_names#full_resource_name',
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListTagBindingsResponseSchema),
  postV3TagBindings: oc
    .route({
      method: 'POST',
      path: '/v3/tagBindings',
      tags: ['tagBindings'],
      description: 'Creates a TagBinding between a TagValue and a Google Cloud resource.',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of the TagBinding. This is a String of the form: `tagBindings/{full-resource-name}/{tag-value-name}` (e.g. `tagBindings/%2F%2Fcloudresourcemanager.googleapis.com%2Fprojects%2F123/tagValues/456`).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full resource name of the resource the TagValue is bound to. E.g. `//cloudresourcemanager.googleapis.com/projects/123`',
            ),
          ),
        ),
        tagValue: v.optional(
          v.pipe(
            v.string(),
            v.description('The TagValue of the TagBinding. Must be of the form `tagValues/456`.'),
          ),
        ),
        tagValueNamespacedName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The namespaced name for the TagValue of the TagBinding. Must be in the format `{parent_id}/{tag_key_short_name}/{short_name}`. For methods that support TagValue namespaced name, only one of tag_value_namespaced_name or tag_value may be filled. Requests with both fields will be rejected.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV3TagKeys: oc
    .route({
      method: 'GET',
      path: '/v3/tagKeys',
      tags: ['tagKeys'],
      description: 'Lists all TagKeys for a parent resource.',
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListTagKeysResponseSchema),
  postV3TagKeys: oc
    .route({
      method: 'POST',
      path: '/v3/tagKeys',
      tags: ['tagKeys'],
      description:
        'Creates a new TagKey. If another request with the same parameters is sent while the original request is in process, the second request will receive an error. A maximum of 1000 TagKeys can exist under a parent at any given time.',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. User-assigned description of the TagKey. Must not exceed 256 characters. Read-write.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagKeyRequest for details.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name for a TagKey. Must be in the format `tagKeys/{tag_key_id}`, where `tag_key_id` is the generated numeric id for the TagKey.',
            ),
          ),
        ),
        namespacedName: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Immutable. Namespaced name of the TagKey.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Immutable. The resource name of the TagKey's parent. A TagKey can be parented by an Organization or a Project. For a TagKey parented by an Organization, its parent must be in the form `organizations/{org_id}`. For a TagKey parented by a Project, its parent can be in the form `projects/{project_id}` or `projects/{project_number}`.",
            ),
          ),
        ),
        purpose: v.optional(
          v.pipe(
            v.picklist(['PURPOSE_UNSPECIFIED', 'GCE_FIREWALL', 'DATA_GOVERNANCE']),
            v.description(
              'Optional. A purpose denotes that this Tag is intended for use in policies of a specific policy engine, and will involve that policy engine in management operations involving this Tag. A purpose does not grant a policy engine exclusive rights to the Tag, and it may be referenced by other policy engines. A purpose cannot be changed once set.',
            ),
          ),
        ),
        purposeData: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. Purpose data corresponds to the policy system that the tag is intended for. See documentation for `Purpose` for formatting of this field. Purpose data cannot be changed once set.',
            ),
          ),
        ),
        shortName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The user friendly name for a TagKey. The short name should be unique for TagKeys within the same tag namespace. The short name must be 1-63 characters, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV3TagKeysNamespaced: oc
    .route({
      method: 'GET',
      path: '/v3/tagKeys/namespaced',
      tags: ['tagKeys'],
      description:
        'Retrieves a TagKey by its namespaced name. This method will return `PERMISSION_DENIED` if the key does not exist or the user does not have permission to view it.',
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
        name: v.optional(v.string()),
      }),
    )
    .output(TagKeySchema),
  getV3TagValues: oc
    .route({
      method: 'GET',
      path: '/v3/tagValues',
      tags: ['tagValues'],
      description: 'Lists all TagValues for a specific TagKey.',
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListTagValuesResponseSchema),
  postV3TagValues: oc
    .route({
      method: 'POST',
      path: '/v3/tagValues',
      tags: ['tagValues'],
      description:
        'Creates a TagValue as a child of the specified TagKey. If a another request with the same parameters is sent while the original request is in process the second request will receive an error. A maximum of 1000 TagValues can exist under a TagKey at any given time.',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. User-assigned description of the TagValue. Must not exceed 256 characters. Read-write.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagValueRequest for details.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Immutable. Resource name for TagValue in the format `tagValues/456`.'),
          ),
        ),
        namespacedName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The namespaced name of the TagValue. Can be in the form `{organization_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_number}/{tag_key_short_name}/{tag_value_short_name}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Immutable. The resource name of the new TagValue's parent TagKey. Must be of the form `tagKeys/{tag_key_id}`.",
            ),
          ),
        ),
        shortName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. User-assigned short name for TagValue. The short name should be unique for TagValues within the same parent TagKey. The short name must be 63 characters or less, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV3TagValuesNamespaced: oc
    .route({
      method: 'GET',
      path: '/v3/tagValues/namespaced',
      tags: ['tagValues'],
      description:
        'Retrieves a TagValue by its namespaced name. This method will return `PERMISSION_DENIED` if the value does not exist or the user does not have permission to view it.',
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
        name: v.optional(v.string()),
      }),
    )
    .output(TagValueSchema),
  getV3Name: oc
    .route({
      method: 'GET',
      path: '/v3/{name}',
      tags: ['tagValues'],
      description:
        'Retrieves a TagValue. This method will return `PERMISSION_DENIED` if the value does not exist or the user does not have permission to view it.',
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
      }),
    )
    .output(TagValueSchema),
  deleteV3Name: oc
    .route({
      method: 'DELETE',
      path: '/v3/{name}',
      tags: ['tagValues'],
      description: 'Deletes a TagHold.',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  patchV3Name: oc
    .route({
      method: 'PATCH',
      path: '/v3/{name}',
      tags: ['tagValues'],
      description: 'Updates the attributes of the TagValue resource.',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. User-assigned description of the TagValue. Must not exceed 256 characters. Read-write.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagValueRequest for details.',
            ),
          ),
        ),
        namespacedName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The namespaced name of the TagValue. Can be in the form `{organization_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_number}/{tag_key_short_name}/{tag_value_short_name}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Immutable. The resource name of the new TagValue's parent TagKey. Must be of the form `tagKeys/{tag_key_id}`.",
            ),
          ),
        ),
        shortName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. User-assigned short name for TagValue. The short name should be unique for TagValues within the same parent TagKey. The short name must be 63 characters or less, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV3NameMove: oc
    .route({
      method: 'POST',
      path: '/v3/{name}:move',
      tags: ['projects'],
      description:
        "Move a project to another place in your resource hierarchy, under a new resource parent. Returns an operation which can be used to track the process of the project move workflow. Upon success, the `Operation.response` field will be populated with the moved project. The caller must have `resourcemanager.projects.move` permission on the project, on the project's current and proposed new parent. If project has no current parent, or it currently does not have an associated organization resource, you will also need the `resourcemanager.projects.setIamPolicy` permission in the project. ",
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
        destinationParent: v.optional(
          v.pipe(v.string(), v.description('Required. The new parent to move the Project under.')),
        ),
      }),
    )
    .output(OperationSchema),
  postV3NameUndelete: oc
    .route({
      method: 'POST',
      path: '/v3/{name}:undelete',
      tags: ['projects'],
      description:
        'Restores the project identified by the specified `name` (for example, `projects/415104041262`). You can only use this method for a project that has a lifecycle state of DELETE_REQUESTED. After deletion starts, the project cannot be restored. The caller must have `resourcemanager.projects.undelete` permission for this project.',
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
      }),
    )
    .output(OperationSchema),
  getV3ParentTagHolds: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/tagHolds',
      tags: ['tagValues'],
      description: 'Lists TagHolds under a TagValue.',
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
    .output(ListTagHoldsResponseSchema),
  postV3ParentTagHolds: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/tagHolds',
      tags: ['tagValues'],
      description:
        'Creates a TagHold. Returns ALREADY_EXISTS if a TagHold with the same resource and origin exists under the same TagValue.',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this TagHold was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        helpLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A URL where an end user can learn more about removing this hold. E.g. `https://cloud.google.com/resource-manager/docs/tags/tags-creating-and-managing`',
            ),
          ),
        ),
        holder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The name of the resource where the TagValue is being used. Must be less than 200 characters. E.g. `//compute.googleapis.com/compute/projects/myproject/regions/us-east-1/instanceGroupManagers/instance-group`',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of a TagHold. This is a String of the form: `tagValues/{tag-value-id}/tagHolds/{tag-hold-id}` (e.g. `tagValues/123/tagHolds/456`). This resource name is generated by the server.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        origin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional string representing the origin of this request. This field should include human-understandable information to distinguish origins from each other. Must be less than 200 characters. E.g. `migs-35678234`',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV3ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v3/{resource}:getIamPolicy',
      tags: ['tagValues'],
      description:
        "Gets the access control policy for a TagValue. The returned policy may be empty if no such policy or resource exists. The `resource` field should be the TagValue's resource name. For example: `tagValues/1234`. The caller must have the `cloudresourcemanager.googleapis.com/tagValues.getIamPolicy` permission on the identified TagValue to get the access control policy.",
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
  postV3ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v3/{resource}:setIamPolicy',
      tags: ['tagValues'],
      description:
        "Sets the access control policy on a TagValue, replacing any existing policy. The `resource` field should be the TagValue's resource name. For example: `tagValues/1234`. The caller must have `resourcemanager.tagValues.setIamPolicy` permission on the identified tagValue.",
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
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  postV3ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v3/{resource}:testIamPermissions',
      tags: ['tagValues'],
      description:
        "Returns permissions that a caller has on the specified TagValue. The `resource` field should be the TagValue's resource name. For example: `tagValues/1234`. There are no permissions required for making this API call.",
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
