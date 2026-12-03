import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    .input(type({ template_id: type('string') }))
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
    .input(type({ template_id: type('string') })),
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
      type({
        template_id: type('string'),
        'template_version_id?': type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    .input(type({ job_id: type('string') }))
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
      type({
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        template_id: type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        batch_id: type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        enterprise_id: type('string'),
        categories: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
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
      type({
        'query?': type('string'),
        'scope?': type('string'),
        'sort?': type('string'),
        'direction?': type("'ASC' | 'DESC'"),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        'query?': type('string'),
        'sort?': type('string'),
        'direction?': type("'ASC' | 'DESC'"),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    .input(type({ hub_id: type('string') }))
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
      type({
        hub_id: type('string'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          ),
        'description?': type('string').describe('Description of the Box Hub.'),
        'is_ai_enabled?': type('boolean').describe(
          'Indicates if AI features are enabled for the Box Hub.',
        ),
        'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
          'Indicates if collaboration is restricted to the enterprise.',
        ),
        'can_non_owners_invite?': type('boolean').describe(
          'Indicates if non-owners can invite others to the Box Hub.',
        ),
        'can_shared_link_be_created?': type('boolean').describe(
          'Indicates if a shared link can be created for the Box Hub.',
        ),
        'can_public_shared_link_be_created?': type('boolean').describe(
          'Indicates if a public shared link can be created for the Box Hub.',
        ),
        'copy_hub_access?': type("'all' | 'company' | 'none'").describe(
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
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
    .input(type({ hub_id: type('string') })),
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
      type({
        hub_id: type('string'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          ),
        'description?': type('string').describe('Description of the Box Hub.'),
        'include_items?': type('boolean').describe(
          'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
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
      type({
        hub_id: type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    .input(type({ hub_collaboration_id: type('string') }))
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
      type({
        hub_collaboration_id: type('string'),
        'role?': type('string').describe(
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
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
    .input(type({ hub_collaboration_id: type('string') })),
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
      type({
        hub_id: type('string'),
        'parent_id?': type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        hub_id: type('string'),
        'operations?': type(HubItemOperationSchema)
          .array()
          .describe('List of operations to perform on Box Hub items.'),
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
      type({
        hub_id: type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        hub_id: type('string'),
        page_id: type('string'),
        'marker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    .input(type({ shield_list_id: type('string') }))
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
      type({
        shield_list_id: type('string'),
        name: type('string').describe('The name of the shield list.'),
        'description?': type('string').describe('Optional description of Shield List.'),
        content: type(ShieldListContentRequestSchema).and(
          type('unknown').describe(
            'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
          ),
        ),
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
    .input(type({ shield_list_id: type('string') })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': type('string'),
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
      type({
        name: type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
        'storage_policy_id?': type('string').describe(
          'The ID of the storage policy that the archive is assigned to.',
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
      type({
        archive_id: type('string'),
        'name?': type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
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
    .input(type({ archive_id: type('string') })),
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
