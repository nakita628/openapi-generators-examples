import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ArchiveSchema,
  ArchivesSchema,
  DocGenBatchBaseSchema,
  DocGenBatchCreateRequestSchema,
  DocGenJobSchema,
  DocGenJobsFullSchema,
  DocGenJobsSchema,
  DocGenTagsSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplateSchema,
  DocGenTemplatesSchema,
  EnterpriseConfigurationSchema,
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
  HubCollaborationCreateRequestSchema,
  HubCollaborationSchema,
  HubCollaborationsSchema,
  HubCreateRequestSchema,
  HubDocumentBlocksSchema,
  HubDocumentPagesSchema,
  HubItemOperationSchema,
  HubItemsManageResponseSchema,
  HubItemsSchema,
  HubSchema,
  HubsSchema,
  ShieldListContentRequestSchema,
  ShieldListSchema,
  ShieldListsCreateSchema,
  ShieldListsSchema,
} from './components'

export const contract = {
  getDocgenTemplates: oc
    .route({
      method: 'GET',
      path: '/docgen_templates',
      tags: ['Box Doc Gen templates'],
      summary: 'List Box Doc Gen templates',
      description: 'Lists Box Doc Gen templates on which the user is a collaborator.',
      successDescription: 'Returns a collection of templates.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocGenTemplatesSchema),
  postDocgenTemplates: oc
    .route({
      method: 'POST',
      path: '/docgen_templates',
      tags: ['Box Doc Gen templates'],
      summary: 'Create Box Doc Gen template',
      description: 'Marks a file as a Box Doc Gen template.',
      successStatus: 201,
      successDescription: 'The file which has now been marked as a Box Doc Gen template.',
    })
    .input(DocGenTemplateCreateRequestSchema)
    .output(DocGenTemplateBaseSchema),
  getDocgenTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/docgen_templates/{template_id}',
      tags: ['Box Doc Gen templates'],
      summary: 'Get Box Doc Gen template by ID',
      description: 'Lists details of a specific Box Doc Gen template.',
      successDescription: 'Returns a template.',
    })
    .input(v.object({ template_id: v.string() }))
    .output(DocGenTemplateSchema),
  deleteDocgenTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/docgen_templates/{template_id}',
      tags: ['Box Doc Gen templates'],
      summary: 'Delete Box Doc Gen template',
      description: 'Unmarks file as Box Doc Gen template.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when a file is no longer marked as a Box Doc Gen template.',
    })
    .input(v.object({ template_id: v.string() })),
  getDocgenTemplatesTemplateIdTags: oc
    .route({
      method: 'GET',
      path: '/docgen_templates/{template_id}/tags',
      tags: ['Box Doc Gen templates'],
      summary: 'List all Box Doc Gen template tags in template',
      description: 'Lists all tags in a Box Doc Gen template.',
      successDescription: 'A list of document generation template tags.',
    })
    .input(
      v.object({
        template_id: v.string(),
        template_version_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocGenTagsSchema),
  getDocgenJobsJobId: oc
    .route({
      method: 'GET',
      path: '/docgen_jobs/{job_id}',
      tags: ['Box Doc Gen'],
      summary: 'Get Box Doc Gen job by ID',
      description: 'Get details of the Box Doc Gen job.',
      successDescription: 'Details of the Box Doc Gen job.',
    })
    .input(v.object({ job_id: v.string() }))
    .output(DocGenJobSchema),
  getDocgenJobs: oc
    .route({
      method: 'GET',
      path: '/docgen_jobs',
      tags: ['Box Doc Gen'],
      summary: 'List all Box Doc Gen jobs',
      description: 'Lists all Box Doc Gen jobs for a user.',
      successDescription: 'A list of Box Doc Gen jobs.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocGenJobsFullSchema),
  getDocgenTemplateJobsTemplateId: oc
    .route({
      method: 'GET',
      path: '/docgen_template_jobs/{template_id}',
      tags: ['Box Doc Gen templates'],
      summary: 'Get list of all Box Doc Gen jobs for template',
      description: 'Lists the users jobs which use this template.',
      successDescription: 'A single Box Doc Gen template.',
    })
    .input(
      v.object({
        template_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocGenJobsSchema),
  getDocgenBatchJobsBatchId: oc
    .route({
      method: 'GET',
      path: '/docgen_batch_jobs/{batch_id}',
      tags: ['Box Doc Gen'],
      summary: 'Get Box Doc Gen jobs by batch ID',
      description: 'Lists Box Doc Gen jobs in a batch.',
      successDescription: 'Returns a list of Box Doc Gen jobs in a Box Doc Gen batch.',
    })
    .input(
      v.object({
        batch_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocGenJobsSchema),
  postDocgenBatches: oc
    .route({
      method: 'POST',
      path: '/docgen_batches',
      tags: ['Box Doc Gen'],
      summary: 'Generate document using Box Doc Gen template',
      description: 'Generates a document using a Box Doc Gen template.',
      successStatus: 202,
      successDescription: 'The created Batch ID.',
    })
    .input(DocGenBatchCreateRequestSchema)
    .output(DocGenBatchBaseSchema),
  getEnterpriseConfigurationsEnterpriseId: oc
    .route({
      method: 'GET',
      path: '/enterprise_configurations/{enterprise_id}',
      tags: ['Enterprise Configurations'],
      summary: 'Get enterprise configuration',
      description: 'Retrieves the configuration for an enterprise.',
      successDescription: 'Returns the enterprise configuration.',
    })
    .input(
      v.object({
        enterprise_id: v.string(),
        categories: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(EnterpriseConfigurationSchema),
  getHubs: oc
    .route({
      method: 'GET',
      path: '/hubs',
      tags: ['Box Hubs'],
      summary: 'List all Box Hubs',
      description: 'Retrieves all Box Hubs for requesting user.',
      successDescription: 'Returns all Box Hubs for the given user or enterprise.',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        scope: v.optional(v.optional(v.string(), 'all')),
        sort: v.optional(v.optional(v.string(), 'relevance')),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubsSchema),
  postHubs: oc
    .route({
      method: 'POST',
      path: '/hubs',
      tags: ['Box Hubs'],
      summary: 'Create Box Hub',
      description: 'Creates a new Box Hub.',
      successStatus: 201,
      successDescription: 'Returns a new Hub object.',
    })
    .input(HubCreateRequestSchema)
    .output(HubSchema),
  getEnterpriseHubs: oc
    .route({
      method: 'GET',
      path: '/enterprise_hubs',
      tags: ['Box Hubs'],
      summary: 'List all Box Hubs for requesting enterprise',
      description:
        'Retrieves all Box Hubs for a given enterprise.\n\nAdmins or Hub Co-admins of an enterprise\nwith GCM scope can make this call.',
      successDescription: 'Returns all Box Hubs for the given user or enterprise.',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), 'relevance')),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubsSchema),
  getHubsHubId: oc
    .route({
      method: 'GET',
      path: '/hubs/{hub_id}',
      tags: ['Box Hubs'],
      summary: 'Get Box Hub information by ID',
      description: 'Retrieves details for a Box Hub by its ID.',
      successDescription: 'Returns a hub object.',
    })
    .input(v.object({ hub_id: v.string() }))
    .output(HubSchema),
  putHubsHubId: oc
    .route({
      method: 'PUT',
      path: '/hubs/{hub_id}',
      tags: ['Box Hubs'],
      summary: 'Update Box Hub information by ID',
      description:
        'Updates a Box Hub. Can be used to change title, description, or Box Hub settings.',
      successDescription: 'Returns a Hub object.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
            ),
            v.metadata({ examples: ['Hub Title'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the Box Hub.'),
            v.metadata({ examples: ['This is a description of the Box Hub.'] }),
          ),
        ),
        is_ai_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if AI features are enabled for the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_collaboration_restricted_to_enterprise: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if collaboration is restricted to the enterprise.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_non_owners_invite: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if non-owners can invite others to the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_shared_link_be_created: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if a shared link can be created for the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_public_shared_link_be_created: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if a public shared link can be created for the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        copy_hub_access: v.optional(
          v.pipe(
            v.picklist(['all', 'company', 'none']),
            v.description(
              'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
            ),
            v.metadata({ examples: ['company'] }),
          ),
        ),
      }),
    )
    .output(HubSchema),
  deleteHubsHubId: oc
    .route({
      method: 'DELETE',
      path: '/hubs/{hub_id}',
      tags: ['Box Hubs'],
      summary: 'Delete Box Hub',
      description: 'Deletes a single Box Hub.',
      successStatus: 204,
      successDescription: 'A blank response is returned if the hub was\nsuccessfully deleted.',
    })
    .input(v.object({ hub_id: v.string() })),
  postHubsHubIdCopy: oc
    .route({
      method: 'POST',
      path: '/hubs/{hub_id}/copy',
      tags: ['Box Hubs'],
      summary: 'Copy Box Hub',
      description: 'Creates a copy of a Box Hub.\n\nThe original Box Hub will not be modified.',
      successStatus: 201,
      successDescription: 'Returns a new Hub object.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
            ),
            v.metadata({ examples: ['Hub Title'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the Box Hub.'),
            v.metadata({ examples: ['This is a description of the Box Hub.'] }),
          ),
        ),
        include_items: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(HubSchema),
  getHubCollaborations: oc
    .route({
      method: 'GET',
      path: '/hub_collaborations',
      tags: ['Box Hub Collaborations'],
      summary: 'Get Box Hub collaborations',
      description: 'Retrieves all collaborations for a Box Hub.',
      successDescription: 'Retrieves the collaborations associated with the specified Box Hub.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubCollaborationsSchema),
  postHubCollaborations: oc
    .route({
      method: 'POST',
      path: '/hub_collaborations',
      tags: ['Box Hub Collaborations'],
      summary: 'Create Box Hub collaboration',
      description:
        'Adds a collaboration for a single user or a single group to a Box Hub.\n\nCollaborations can be created using email address, user IDs, or group IDs.',
      successStatus: 201,
      successDescription: 'Returns a new Box Hub collaboration object.',
    })
    .input(HubCollaborationCreateRequestSchema)
    .output(HubCollaborationSchema),
  getHubCollaborationsHubCollaborationId: oc
    .route({
      method: 'GET',
      path: '/hub_collaborations/{hub_collaboration_id}',
      tags: ['Box Hub Collaborations'],
      summary: 'Get Box Hub collaboration by collaboration ID',
      description: 'Retrieves details for a Box Hub collaboration by collaboration ID.',
      successDescription: 'Returns a Box Hub collaboration object.',
    })
    .input(v.object({ hub_collaboration_id: v.string() }))
    .output(HubCollaborationSchema),
  putHubCollaborationsHubCollaborationId: oc
    .route({
      method: 'PUT',
      path: '/hub_collaborations/{hub_collaboration_id}',
      tags: ['Box Hub Collaborations'],
      summary: 'Update Box Hub collaboration',
      description: 'Updates a Box Hub collaboration.\nCan be used to change the Box Hub role.',
      successDescription: 'Returns an updated Box Hub collaboration object.',
    })
    .input(
      v.object({
        hub_collaboration_id: v.string(),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
            ),
            v.metadata({ examples: ['editor'] }),
          ),
        ),
      }),
    )
    .output(HubCollaborationSchema),
  deleteHubCollaborationsHubCollaborationId: oc
    .route({
      method: 'DELETE',
      path: '/hub_collaborations/{hub_collaboration_id}',
      tags: ['Box Hub Collaborations'],
      summary: 'Remove Box Hub collaboration',
      description: 'Deletes a single Box Hub collaboration.',
      successStatus: 204,
      successDescription:
        'A blank response is returned if the Box Hub collaboration was\nsuccessfully deleted.',
    })
    .input(v.object({ hub_collaboration_id: v.string() })),
  getHubItems: oc
    .route({
      method: 'GET',
      path: '/hub_items',
      tags: ['Box Hub Items'],
      summary: 'Get Box Hub items',
      description: 'Retrieves all items associated with a Box Hub.',
      successDescription: 'Retrieves the items associated with the specified Box Hub.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        parent_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubItemsSchema),
  postHubsHubIdManageItems: oc
    .route({
      method: 'POST',
      path: '/hubs/{hub_id}/manage_items',
      tags: ['Box Hub Items'],
      summary: 'Manage Box Hub items',
      description: 'Adds and/or removes Box Hub items from a Box Hub.',
      successStatus: 207,
      successDescription: 'Retrieves the status of all the operations.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        operations: v.optional(
          v.pipe(
            v.array(HubItemOperationSchema),
            v.description('List of operations to perform on Box Hub items.'),
          ),
        ),
      }),
    )
    .output(HubItemsManageResponseSchema),
  getHubDocumentPages: oc
    .route({
      method: 'GET',
      path: '/hub_document_pages',
      tags: ['Box Hub Document'],
      summary: 'List Hub Document Pages',
      description:
        'Retrieves a list of Hub Document Pages for the specified hub.\nIncludes both root-level pages and sub pages.',
      successDescription:
        'Returns a Hub Document Pages response whose `entries` array contains root-level pages and sub pages. Includes pagination when more results are available.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubDocumentPagesSchema),
  getHubDocumentBlocks: oc
    .route({
      method: 'GET',
      path: '/hub_document_blocks',
      tags: ['Box Hub Document'],
      summary: 'List Hub Document blocks for page',
      description:
        'Retrieves a sorted list of all Hub Document Blocks on a specified page in the hub document, excluding items.\nBlocks are hierarchically organized by their `parent_id`.\nBlocks are sorted in order based on user specification in the user interface.\nThe response will only include content blocks that belong to the specified page. This will not include sub pages or sub page content blocks.',
      successDescription:
        'Returns a Hub Document Blocks response whose `entries` array contains all content blocks of the specified page, except for items.\nTo retrieve items, use the `GET /hub_items` endpoint.',
    })
    .input(
      v.object({
        hub_id: v.string(),
        page_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubDocumentBlocksSchema),
  getShieldLists: oc
    .route({
      method: 'GET',
      path: '/shield_lists',
      tags: ['Shield lists'],
      summary: 'Get all shield lists in enterprise',
      description: 'Retrieves all shield lists in the enterprise.',
      successDescription: 'Returns the list of shield list objects.',
    })
    .output(ShieldListsSchema),
  postShieldLists: oc
    .route({
      method: 'POST',
      path: '/shield_lists',
      tags: ['Shield lists'],
      summary: 'Create shield list',
      description: 'Creates a shield list.',
      successDescription: 'Returns the shield list object.',
    })
    .input(ShieldListsCreateSchema)
    .output(ShieldListSchema),
  getShieldListsShieldListId: oc
    .route({
      method: 'GET',
      path: '/shield_lists/{shield_list_id}',
      tags: ['Shield lists'],
      summary: 'Get single shield list by shield list id',
      description: 'Retrieves a single shield list by its ID.',
      successDescription: 'Returns the shield list object.',
    })
    .input(v.object({ shield_list_id: v.string() }))
    .output(ShieldListSchema),
  putShieldListsShieldListId: oc
    .route({
      method: 'PUT',
      path: '/shield_lists/{shield_list_id}',
      tags: ['Shield lists'],
      summary: 'Update shield list',
      description: 'Updates a shield list.',
      successDescription: 'Returns the shield list object.',
    })
    .input(
      v.object({
        shield_list_id: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the shield list.'),
          v.metadata({ examples: ['My Shield List'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of Shield List.'),
            v.metadata({ examples: ['A list of things that are shielded'] }),
          ),
        ),
        content: v.intersect([
          ShieldListContentRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
            ),
          ),
        ]),
      }),
    )
    .output(ShieldListSchema),
  deleteShieldListsShieldListId: oc
    .route({
      method: 'DELETE',
      path: '/shield_lists/{shield_list_id}',
      tags: ['Shield lists'],
      summary: 'Delete single shield list by shield list id',
      description: 'Delete a single shield list by its ID.',
      successStatus: 204,
      successDescription: 'Shield List correctly removed. No content in response.',
    })
    .input(v.object({ shield_list_id: v.string() })),
  getArchives: oc
    .route({
      method: 'GET',
      path: '/archives',
      tags: ['Archives'],
      summary: 'List archives',
      description:
        'Retrieves archives for an enterprise.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      successDescription: 'Returns a list of archives in the enterprise.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(ArchivesSchema),
  postArchives: oc
    .route({
      method: 'POST',
      path: '/archives',
      tags: ['Archives'],
      summary: 'Create archive',
      description:
        'Creates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      successStatus: 201,
      successDescription: 'Returns a new archive object.',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the archive.'),
          v.metadata({ examples: ['Some Archive'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the archive.'),
            v.metadata({ examples: ['This is an archive for important documents.'] }),
          ),
        ),
        storage_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the storage policy that the archive is assigned to.'),
            v.metadata({ examples: ['100001'] }),
          ),
        ),
      }),
    )
    .output(ArchiveSchema),
  putArchivesArchiveId: oc
    .route({
      method: 'PUT',
      path: '/archives/{archive_id}',
      tags: ['Archives'],
      summary: 'Update archive',
      description:
        'Updates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      successDescription: 'Returns the updated archive object.',
    })
    .input(
      v.object({
        archive_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the archive.'),
            v.metadata({ examples: ['Some Archive'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the archive.'),
            v.metadata({ examples: ['This is an archive for important documents.'] }),
          ),
        ),
      }),
    )
    .output(ArchiveSchema),
  deleteArchivesArchiveId: oc
    .route({
      method: 'DELETE',
      path: '/archives/{archive_id}',
      tags: ['Archives'],
      summary: 'Delete archive',
      description:
        'Permanently deletes an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).\n\n<Danger>\nThis endpoint is currently unavailable. Please contact support for assistance.\n</Danger>',
      successStatus: 204,
      successDescription: 'Returns an empty response when the archive has been deleted.',
    })
    .input(v.object({ archive_id: v.string() })),
  postExternalUsersSubmitDeleteJob: oc
    .route({
      method: 'POST',
      path: '/external_users/submit_delete_job',
      tags: ['External Users'],
      summary: 'Submit job to delete external users',
      description:
        'Delete external users from current user enterprise. This will remove each\nexternal user from all invited collaborations within the current enterprise.',
      successStatus: 207,
      successDescription:
        'Multi-status response containing the result for each external user deletion request.',
    })
    .input(ExternalUsersSubmitDeleteJobRequestSchema)
    .output(ExternalUsersSubmitDeleteJobResponseSchema),
}
