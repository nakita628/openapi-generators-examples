import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['Base'],
    summary: 'Root',
    description:
      '#### Returns\nA JSON object with `meta` and `links` keys.\n\nThe `meta` key contains information such as a welcome message from the API, the specified version of the request, and the full representation of the current user, if authentication credentials were provided in the request.\n\nThe `links` key contains links to the following entity collections: [addons](#tag/Addons), [collections](), [institutions](#tag/Institutions), [licenses](#tag/Licenses), [registration schemas](#tag/Registration Schemas), [nodes](#tag/Nodes), [registrations](#tag/Registrations), [users](#tag/Users)',
  }),
  getActions: oc.route({
    method: 'GET',
    path: '/actions/',
    tags: ['Logs'],
    summary: 'Actions',
    description:
      "\nA log can have one of many actions. The complete list of loggable actions (in the format {identifier}: {description}) is as follows:\n* `project_created`: A Node is created\n* `project_registered`: A Node is registered\n* `project_deleted`: A Node is deleted\n* `created_from`: A Node is created using an existing Node as a template\n* `pointer_created`: A Pointer is created\n* `pointer_forked`: A Pointer is forked\n* `pointer_removed`: A Pointer is removed\n* `node_removed`: A component is deleted\n* `node_forked`: A Node is forked\n---\n* `made_public`: A Node is made public\n* `made_private`: A Node is made private\n* `tag_added`: A tag is added to a Node\n* `tag_removed`: A tag is removed from a Node\n* `edit_title`: A Node's title is changed\n* `edit_description`: A Node's description is changed\n* `updated_fields`: One or more of a Node's fields are changed\n* `external_ids_added`: An external identifier is added to a Node (e.g. DOI, ARK)\n* `view_only_link_added`: A view-only link was added to a Node\n* `view_only_link_removed`:  A view-only link was removed from a Node\n---\n* `contributor_added`: A Contributor is added to a Node\n* `contributor_removed`: A Contributor is removed from a Node\n* `contributors_reordered`: A Contributor's position in a Node's bibliography is changed\n* `permissions_updated`: A Contributor`s permissions on a Node are changed\n* `made_contributor_visible`: A Contributor is made bibliographically visible on a Node\n* `made_contributor_invisible`: A Contributor is made bibliographically invisible on a Node\n---\n* `wiki_updated`: A Node's wiki is updated\n* `wiki_deleted`: A Node's wiki is deleted\n* `wiki_renamed`: A Node's wiki is renamed\n* `made_wiki_public`: A Node's wiki is made public\n* `made_wiki_private`: A Node's wiki is made private\n---\n* `addon_added`: An add-on is linked to a Node\n* `addon_removed`: An add-on is unlinked from a Node\n* `addon_file_moved`: A File in a Node's linked add-on is moved\n* `addon_file_copied`: A File in a Node's linked add-on is copied\n* `addon_file_renamed`: A File in a Node's linked add-on is renamed\n* `node_authorized`: An addon is authorized for a project\n* `node_deauthorized`: An addon is deauthorized for a project\n* `folder_created`: A Folder is created in a Node's linked add-on\n* `file_added`: A File is added to a Node's linked add-on\n* `file_updated`: A File is updated on a Node's linked add-on\n* `file_removed`: A File is removed from a Node's linked add-on\n* `file_restored`: A File is restored in a Node's linked add-on\n---\n* `comment_added`: A Comment is added to some item\n* `comment_removed`: A Comment is removed from some item\n* `comment_updated`: A Comment is updated on some item\n---\n* `embargo_initiated`: An embargoed Registration is proposed on a Node\n* `embargo_approved`: A proposed Embargo of a Node is approved\n* `embargo_cancelled`: A proposed Embargo of a Node is cancelled\n* `embargo_completed`: A proposed Embargo of a Node is completed\n* `retraction_initiated`: A Withdrawal of a Registration is proposed\n* `retraction_approved`: A Withdrawal of a Registration is approved\n* `retraction_cancelled`: A Withdrawal of a Registration is cancelled\n* `registration_initiated`: A Registration of a Node is proposed\n* `registration_approved`: A proposed Registration is approved\n* `registration_cancelled`: A proposed Registration is cancelled",
  }),
  getAddons: oc.route({
    method: 'GET',
    path: '/addons/',
    tags: ['Addons'],
    summary: 'List all addons',
    description:
      '\nA paginated list of addons configurable with the OSF, for read purposes only.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 addons. Each resource in the array is a separate addon object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  }),
  getCitationsStyles: oc.route({
    method: 'GET',
    path: '/citations/styles/',
    tags: ['Citations'],
    summary: 'List all citation styles',
    description:
      '\nA paginated list of all standard citation styles available for rendering citations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 citation styles. Each resource in the array is a separate citation syle and contains the full representation of the citation style object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/citations/styles/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.\n#### Errors\nThis request should never return an error.',
  }),
  getCitationsStylesStyleId: oc
    .route({
      method: 'GET',
      path: '/citations/styles/{style_id}/',
      tags: ['Citations'],
      summary: 'Retrieve a citation style',
      description:
        'Retrieves the details of a citation style.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested citation style, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ style_id: z.string() })),
  getCollections: oc.route({
    method: 'GET',
    path: '/collections/',
    tags: ['Collections'],
    summary: 'List all Collections',
    description:
      'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  }),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections/',
      tags: ['Collections'],
      summary: 'Create a Collection',
      description:
        'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 201,
    })
    .input(
      z
        .object({})
        .meta({
          examples: [
            {
              data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' },
            },
          ],
        }),
    ),
  getCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/',
      tags: ['Collections'],
      summary: 'Retrieve a Collection',
      description:
        'Retrieves a collection, if the user has appropriate permissions.\n\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string() })),
  deleteCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_id}/',
      tags: ['Collections'],
      summary: 'Delete a Collection',
      description:
        'Deletes a collection, if the user has appropriate permissions.\n#### Permissions\nUsers must have write permissions on a collection in order to delete it\n#### Returns\nNothing is returned in the body',
      successStatus: 204,
    })
    .input(z.object({ collection_id: z.string() })),
  getCollectionsCollectionIdCollectedMetadata: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/collected_metadata/',
      tags: ['Collections'],
      summary: 'Retrieve a list of collected metadata for a collection',
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
    })
    .input(z.object({ collection_id: z.string() })),
  postCollectionsCollectionIdCollectedMetadata: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_id}/collected_metadata/',
      tags: ['Collections'],
      summary: 'Add Metadata or Subjects to a Entity in a Collection',
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 201,
    })
    .input(z.object({ collection_id: z.string() })),
  getCollectionsCollectionIdCollectedMetadataCgmId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/collected_metadata/{cgm_id}',
      tags: ['Collections'],
      summary: 'Retrieve Specific Metadata for a Collection',
      description:
        '\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
    })
    .input(z.object({ collection_id: z.string(), cgm_id: z.string() })),
  postCollectionsCollectionIdCollectedMetadataCgmId: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_id}/collected_metadata/{cgm_id}',
      tags: ['Collections'],
      summary: 'Add Metadata or Subjects to an Entity in a Collection',
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 201,
    })
    .input(z.object({ collection_id: z.string(), cgm_id: z.string() })),
  deleteCollectionsCollectionIdCollectedMetadataCgmId: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_id}/collected_metadata/{cgm_id}',
      tags: ['Collections'],
      summary: 'Delete Collection Metadata from entitiy',
      description:
        '\n#### Permissions\nOnly a user with collection admin permissions can delete collected metadata\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 204,
      successDescription: 'NO CONTENT',
    })
    .input(z.object({ collection_id: z.string(), cgm_id: z.string() })),
  getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
      tags: ['Collections'],
      summary: 'Retrieve subject metadata for a specific piece of metadata in a collection',
      description:
        '\n#### Permissions\nThis is public for a logged out user when an entity is public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string(), cgm_id: z.string() })),
  postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
      tags: ['Collections'],
      summary: 'Update subjects for a specific piece of metadata in a collection',
      description:
        '\n#### Permissions\nThis is editable for a user with a write permission for this collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 201,
    })
    .input(z.object({ collection_id: z.string(), cgm_id: z.string() })),
  getCollectionsCollectionIdCollectedMetadataCgmIdSubjects: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/collected_metadata/{cgm_id}/subjects/',
      tags: ['Collections'],
      summary: 'Retrieve subject data for a specific piece of metadata info for a collection',
      description:
        '\n#### Permissions\nIn order to view these subject it must be a public collection or a user must have read permissions for collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error, other then permissions errors.',
    })
    .input(z.object({ collection_id: z.string(), cgm_id: z.string() })),
  getCollectionsCollectionIdLinkedNodes: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/linked_nodes',
      tags: ['Collections'],
      summary: 'List All Linked Nodes for a Collection',
      description:
        'List of all nodes linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string() })),
  getCollectionsCollectionIdLinkedNodesRelationships: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/linked_nodes/relationships/',
      tags: ['Collections'],
      summary: 'Give a Sparse List of Node Ids',
      description:
        'List of all the node ids linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string() })),
  postCollectionsCollectionIdLinkedNodesRelationships: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_id}/linked_nodes/relationships/',
      tags: ['Collections'],
      summary: 'Link Nodes to Collection',
      description:
        'This endpoint allow users to a add a node to a collection by issuing a POST request.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 201,
    })
    .input(z.object({ collection_id: z.string() })),
  deleteCollectionsCollectionIdLinkedNodesRelationships: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_id}/linked_nodes/relationships/',
      tags: ['Collections'],
      summary: 'Remove Nodes From Collection',
      description:
        '\nThis removes associated nodes from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove nodes from this collection.\n#### Returns\nNothing in the response body.',
    })
    .input(z.object({ collection_id: z.string() })),
  getCollectionsCollectionIdLinkedPreprints: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/linked_preprints/',
      tags: ['Collections'],
      summary: 'List All Linked Preprints for a Collection',
      description:
        'List of all preprints linked to the given collection.\n#### Permissions\nThis returns all public preprints associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string() })),
  getCollectionsCollectionIdLinkedRegistrations: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/linked_registrations/',
      tags: ['Collections'],
      summary: 'List All Linked Registrations for a Collection',
      description:
        'List of all registrations linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string() })),
  getCollectionsCollectionIdLinkedRegistrationsRelationships: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/linked_registrations/relationships/',
      tags: ['Collections'],
      summary: 'Give a Sparse List of Registrations Ids',
      description:
        'List of all the registration ids linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ collection_id: z.string() })),
  postCollectionsCollectionIdLinkedRegistrationsRelationships: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_id}/linked_registrations/relationships/',
      tags: ['Collections'],
      summary: 'Link Registrations to Collection',
      description:
        'This endpoint allow users to a add a registration to a collection by issuing a POST request.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      successStatus: 201,
    })
    .input(z.object({ collection_id: z.string() })),
  deleteCollectionsCollectionIdLinkedRegistrationsRelationships: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_id}/linked_registrations/relationships/',
      tags: ['Collections'],
      summary: 'Remove Registrations From Collection',
      description:
        '\nThis removes associated registrations from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove registrations from this collection.\n#### Returns\nNothing in the response body.',
    })
    .input(z.object({ collection_id: z.string() })),
  getCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/comments/{comment_id}/',
      tags: ['Comments'],
      summary: 'Retrieve a comment',
      description:
        'Retrieves the details of a comment\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested comment, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ comment_id: z.string() })),
  putCommentsCommentId: oc
    .route({
      method: 'PUT',
      path: '/comments/{comment_id}/',
      tags: ['Comments'],
      summary: 'Update a comment',
      description:
        'Updates the specified comment by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns JSON with a `data` key containing the new representation of the updated comment, if the request is successful.\n\nIf the request is unsuccessful, JSON with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ comment_id: z.string() })),
  deleteCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/comments/{comment_id}/',
      tags: ['Comments'],
      summary: 'Delete a comment',
      description:
        'Deletes a comment. This action can be undone by setting deleted to False in a comment update request.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ comment_id: z.string() })),
  getDraftRegistrations: oc.route({
    method: 'GET',
    path: '/draft_registrations/',
    tags: ['Draft Registrations'],
    summary: 'Retrieve a list of Draft Registrations',
    description:
      'Retrieve a list of all currently available Draft Registrations for that user.\n#### Permissions\nOnly Draft Registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  }),
  postDraftRegistrations: oc
    .route({
      method: 'POST',
      path: '/draft_registrations/',
      tags: ['Draft Registrations'],
      summary: 'Create a Draft Registration',
      description:
        "This creates a Draft Registration that can be used to edit and register research.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\nA Draft Registration created by this endpoint will not have a Project linked with it by default, but if the user includes a `branched_from` attribute in their Draft Registration creation payload with the value of the `branched_from` being guid of a Project they have permissions for the Draft Registration will be linked to the Project. If you linked your Draft Registration on a Project, your original Project remains editable and will now have the Draft Registration linked to it. \n#### Permissions\nAny user can create a Draft Registration. If the `branched_from` attribute is provided, then the user must be an ADMIN contributor on the Project being registered.\n#### Required\nRequired fields for creating a Draft Registration include:\n\n&nbsp;&nbsp;&nbsp;&nbsp;`schema_id`\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created Draft Registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      successStatus: 201,
    })
    .input(
      z
        .object({
          attributes: z
            .object({
              category: z
                .string()
                .meta({ description: 'The category of the Draft Registration.', readOnly: false })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description: 'The current users permission level for the Draft Registration.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_initiated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_updated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({
                  description: 'The description of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              has_project: z
                .boolean()
                .meta({
                  description:
                    'This indicates whether a Draft Registration was branched from a project.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .object({
                  copyright_holders: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'A copyright holders for the license.',
                          readOnly: true,
                        }),
                    )
                    .meta({
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    })
                    .exactOptional(),
                  year: z
                    .int()
                    .meta({ description: 'The year the copyright was made.', readOnly: false })
                    .exactOptional(),
                })
                .exactOptional(),
              registration_metadata: z
                .object({})
                .meta({
                  description: 'This is a legacy format for `registration_responses`.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary of question IDs and responses from the registration schema.',
                  readOnly: false,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'The searchable tags of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the Draft Registration.', readOnly: false })
                .exactOptional(),
            })
            .meta({
              description: 'The properties of the Draft Registration entity.',
              readOnly: false,
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the draft registration entity.',
              readOnly: true,
            }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the draft registration's page on the OSF.",
                  readOnly: true,
                }),
            })
            .meta({
              description: 'URLs to alternative representations of the draft registration entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              branched_from: z
                .string()
                .meta({
                  description: 'A link to the node that this draft registration was created from.',
                  readOnly: true,
                })
                .exactOptional(),
              initiator: z
                .string()
                .meta({
                  description: 'A link to the user who initiated the draft registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description:
                    'A link to the detailed registration schema that this draft conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description:
                'The type identifier of the draft registration entity (`draft_registrations`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                relationships: {
                  registration_schema: {
                    data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
                  },
                },
                type: 'draft_registrations',
              },
            },
          ],
        }),
    ),
  getDraftRegistrationsDraftId: oc
    .route({
      method: 'GET',
      path: '/draft_registrations/{draft_id}/',
      tags: ['Draft Registrations'],
      summary: 'Retrieve a Draft Registration',
      description:
        "Retrieve the details of a given Draft Registration\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nIf you based your Draft Registration on a Project, your original Project remains editable but will now have the Draft Registration linked to it.\n#### Permissions\nOnly draft registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ draft_id: z.string() })),
  deleteDraftRegistrationsDraftId: oc
    .route({
      method: 'DELETE',
      path: '/draft_registrations/{draft_id}/',
      tags: ['Draft Registrations'],
      summary: 'Delete a draft registration',
      description:
        'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly draft registration contributors with ADMIN permissions may delete draft registrations\n#### Returns\nIf the request is successful, no content is returned.\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      successStatus: 204,
    })
    .input(z.object({ draft_id: z.string() })),
  patchDraftRegistrationsDraftId: oc
    .route({
      method: 'PATCH',
      path: '/draft_registrations/{draft_id}/',
      tags: ['Draft Registrations'],
      summary: 'Update a Draft Registration',
      description:
        "Updates a Draft Registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged. Note this will not register or change the machine state of a Draft Registration, it can only edit the Draft Registration's attributes prior to its registration.\n#### Permissions\nOnly draft registration contributors may view draft registrations and only draft registration contributors with WRITE or ADMIN permissions may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ draft_id: z.string() })),
  getDraftRegistrationsDraftIdContributors: oc
    .route({
      method: 'GET',
      path: '/draft_registrations/{draft_id}/contributors/',
      tags: ['Draft Registrations'],
      summary: 'Retreive a list Contributors from a Draft Registration',
      description:
        'Retrieves the details of all given Contributors for a Draft Registration.\nContributors are users who can make changes to the Draft Registration.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
      successDescription: 'Success',
    })
    .input(z.object({ draft_id: z.string() })),
  postDraftRegistrationsDraftIdContributors: oc
    .route({
      method: 'POST',
      path: '/draft_registrations/{draft_id}/contributors/',
      tags: ['Draft Registrations'],
      summary: 'Add a contributor to a Draft Registration',
      description:
        'Adds a contributor to a Draft Registration, contributors can view, edit, register or delete a Draft Registration depending on their permissions.\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a Draft Registration.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\nAll attributes describing the relationship between the node and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        draft_id: z.string(),
        attributes: z
          .object({
            bibliographic: z
              .boolean()
              .meta({
                description:
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                readOnly: false,
              })
              .exactOptional(),
            index: z
              .int()
              .meta({
                description:
                  'The position of this contributor in the list of project contributors and in project citations.',
                readOnly: false,
              })
              .exactOptional(),
            permission: z
              .enum(['read', 'write', 'admin'])
              .meta({
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
              })
              .exactOptional(),
            unregistered_contributor: z
              .string()
              .meta({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the contributor entity.', readOnly: false })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
            readOnly: true,
          })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            node: z
              .string()
              .meta({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            user: z
              .string()
              .meta({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: false,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
      }),
    ),
  getDraftRegistrationsDraftIdContributorsUserId: oc
    .route({
      method: 'GET',
      path: '/draft_registrations/{draft_id}/contributors/{user_id}/',
      tags: ['Draft Registrations'],
      summary: 'Retreive a Contributor from a Draft Registration',
      description:
        'Retrieves the details of a given contributor.\n\nContributors are users who can view or edit to the Draft Registrations.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
      successDescription: 'Success',
    })
    .input(z.object({ draft_id: z.string(), user_id: z.string() })),
  getDraftRegistrationsDraftIdInstitutions: oc
    .route({
      method: 'GET',
      path: '/draft_registrations/{draft_id}/institutions/',
      tags: ['Draft Registrations'],
      summary: 'Retrieve Institutions afilliated with a Draft Registration',
      description:
        'Once a properly authenticated user has marked their registration as affiliated with an institution, that institution and any others added will appear in this list.',
    })
    .input(z.object({ draft_id: z.string() })),
  getDraftRegistrationsDraftIdSubjects: oc
    .route({
      method: 'GET',
      path: '/draft_registrations/{draft_id}/subjects/',
      tags: ['Draft Registrations'],
      summary: 'Retrieve Subjects associated with a Draft Registration',
      description:
        'This retrieves a list of subjects associated with a Draft Registration. Subjects are formatted here in a flat paginated list, but are hierarchical and nested by specificity of subject matter.',
    })
    .input(z.object({ draft_id: z.string() })),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/',
      tags: ['Files'],
      summary: 'Retrieve a file',
      description:
        "Retrieves the details of a file (or folder)\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n### Waterbutler API actions\n\nFiles can be modified through the Waterbutler API routes found in `links` (`new_folder`, `move`, `upload`, `download`, and `delete`).\n\n#### Download (files)\n\nTo download a file, issue a GET request against the download link. The response will have the Content-Disposition header set, which will will trigger a download in a browser.\n\n#### Create Subfolder (folders)\n\nYou can create a subfolder of an existing folder by issuing a PUT request against the new_folder link. The ?kind=folder portion of the query parameter is already included in the new_folder link. The name of the new subfolder should be provided in the name query parameter. The response will contain a WaterButler folder entity. If a folder with that name already exists in the parent directory, the server will return a 409 Conflict error response.\n\n#### Upload New File (folders)\n\n\n  To upload a file to a folder, issue a PUT request to the folder's upload link with the raw file data in the request body, and the kind and name query parameters set to 'file' and the desired name of the file. The response will contain a WaterButler file entity that describes the new file. If a file with the same name already exists in the folder, the server will return a 409 Conflict error response.\n\n\n#### Update Existing File (file)\n\nTo update an existing file, issue a PUT request to the file's upload link with the raw file data in the request body and the kind query parameter set to \"file\". The update action will create a new version of the file. The response will contain a WaterButler file entity that describes the updated file.\n\n#### Rename (files, folders)\n\nTo rename a file or folder, issue a POST request to the move link with the action body parameter set to \"rename\" and the rename body parameter set to the desired name. The response will contain either a folder entity or file entity with the new name.\n\n#### Move & Copy (files, folders)\n\nMove and copy actions both use the same request structure, a POST to the move url, but with different values for the action body parameters. The path parameter is also required and should be the OSF path attribute of the folder being written to. The rename and conflict parameters are optional. If you wish to change the name of the file or folder at its destination, set the rename parameter to the new name. The conflict param governs how name clashes are resolved. Possible values are replace and keep. replace is the default and will overwrite the file that already exists in the target folder. keep will attempt to keep both by adding a suffix to the new file's name until it no longer conflicts. The suffix will be ' (x)' where x is a increasing integer starting from 1. This behavior is intended to mimic that of the OS X Finder. The response will contain either a folder entity or file entity with the new name.\nFiles and folders can also be moved between nodes and providers. The resource parameter is the id of the node under which the file/folder should be moved. It must agree with the path parameter, that is the path must identify a valid folder under the node identified by resource. Likewise, the provider parameter may be used to move the file/folder to another storage provider, but both the resource and path parameters must belong to a node and folder already extant on that provider. Both resource and provider default to the current node and providers.\nIf a moved/copied file is overwriting an existing file, a 200 OK response will be returned. Otherwise, a 201 Created will be returned.\n\n#### Delete (file, folders)\n\nTo delete a file or folder send a DELETE request to the delete link. Nothing will be returned in the response body.",
    })
    .input(z.object({ file_id: z.string() })),
  patchFilesFileId: oc
    .route({
      method: 'PATCH',
      path: '/files/{file_id}/',
      tags: ['Files'],
      summary: 'Update a file',
      description:
        'Updates the specified file by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns JSON with a `data` key containing the new representation of the updated file, if the request is successful.\n\nIf the request is unsuccessful, JSON with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ file_id: z.string() })),
  getFilesFileIdVersions: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/versions/',
      tags: ['Files'],
      summary: 'List all file versions',
      description:
        '\nA paginated list of all file versions.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 file versions. Each resource in the array is a separate file version object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ file_id: z.string() })),
  getFilesFileIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/versions/{version_id}/',
      tags: ['Files'],
      summary: 'Retrieve a file version',
      description:
        'Retrieves the details of a file version\n#### Returns\n\nReturns a JSON object with a `data` key containing the representation of the requested file, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ file_id: z.string(), version_id: z.string() })),
  getInstitutions: oc.route({
    method: 'GET',
    path: '/institutions/',
    tags: ['Institutions'],
    summary: 'List all institutions',
    description:
      '\nA paginated list of all verified institutions.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include institutions that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/?filter[id]=cos.\n\nInstitutions may be filtered by their `id`, `name`, and `auth_url`',
  }),
  getInstitutionsInstitutionId: oc
    .route({
      method: 'GET',
      path: '/institutions/{institution_id}/',
      tags: ['Institutions'],
      summary: 'Retrieve an institution',
      description:
        'Retrieves the details of an institution\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested institution, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ institution_id: z.string() })),
  getInstitutionsInstitutionIdNodes: oc
    .route({
      method: 'GET',
      path: '/institutions/{institution_id}/nodes/',
      tags: ['Institutions'],
      summary: 'List all affiliated nodes',
      description:
        'A paginated list of all nodes affiliated with an institution.\n#### Versioning\nAs of version `2.2`, affiliated components (in addition to affiliated top-level projects) are returned from this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate nodes object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/nodes?filter[title]=science.\n\nNodes may be filtered by their `id`, `title`, `description`, `public`, `tags`, `category`, `date_created`, `date_modified`, `root`, `parent`, `contributors`, and `preprint`',
    })
    .input(z.object({ institution_id: z.string() })),
  getInstitutionsInstitutionIdRegistrations: oc
    .route({
      method: 'GET',
      path: '/institutions/{institution_id}/registrations/',
      tags: ['Institutions'],
      summary: 'List all affiliated registrations',
      description:
        'A paginated list of all registrations affiliated with an institution.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate users object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/registrations?filter[title]=science.\n\nRegistrations may be filtered by their  `id`, `title`, `description`, `public`, `tags`, `category`, `date_created`, `date_modified`, `root`, `parent`, `contributors`, and `preprint`',
    })
    .input(z.object({ institution_id: z.string() })),
  getInstitutionsInstitutionIdUsers: oc
    .route({
      method: 'GET',
      path: '/institutions/{institution_id}/users/',
      tags: ['Institutions'],
      summary: 'List all affiliated users',
      description:
        'A paginated list of all users affiliated with an institution.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 users. Each resource in the array is a separate users object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include users that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/users?filter[family_name]=Nosek.\n\nUsers may be filtered by their `id`, `full_name`, `given_name`, `middle_names`, and `family_name`',
    })
    .input(z.object({ institution_id: z.string() })),
  getLicenseLicenseId: oc
    .route({
      method: 'GET',
      path: '/license/{license_id}/',
      tags: ['Licenses'],
      summary: 'Retrieve a license',
      description:
        'Retrieves the details of a license.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested license, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ license_id: z.string() })),
  getLicenses: oc.route({
    method: 'GET',
    path: '/licenses/',
    tags: ['Licenses'],
    summary: 'List all licenses',
    description:
      "A paginated list of licenses. The returned licenses are sorted by their name.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of 10 licenses. Each resource in the array is a separate license object and contains the full representation of the license, meaning additional requests to a license's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include licenses that match your filters by utilizing the `filter` query parameter, e.g. [https://api.osf.io/v2/licenses/?filter[name]=apache](https://api.osf.io/v2/licenses/?filter[name]=apache).\n\nLicenses may be filtered by their `id`, and `name`.",
  }),
  getLogsLogId: oc
    .route({
      method: 'GET',
      path: '/logs/{log_id}/',
      tags: ['Logs'],
      summary: 'Retrieve a log',
      description:
        "Retrieves the details of a log.\nA log is permanent immutable record of a node's history. A log is created when a user performs one of many actions. See the [actions](#Logs_logs_actions) section for more details.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested log, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ log_id: z.string() })),
  getNodes: oc.route({
    method: 'GET',
    path: '/nodes/',
    tags: ['Nodes'],
    summary: 'List all nodes',
    description:
      "\nA paginated list of nodes, representing projects and components, on the OSF.\n\nThe returned nodes are those which are public or which the user has access to view.\n\nThe returned nodes are sorted by their `date_modified`, with the most recently updated nodes appearing first.\n\nRegistrations cannot be accessed through this endpoint (use the [registrations](#tag/Registrations) endpoints instead).\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/?filter[title]=reproducibility.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.",
  }),
  postNodes: oc
    .route({
      method: 'POST',
      path: '/nodes/',
      tags: ['Nodes'],
      summary: 'Create a node',
      description:
        'Creates a new node.\n\nOn the OSF, nodes are considered **projects** or **components**. The difference between a project and a component is that a project is a top-level node, and a component is a child of a project.\n\nAdditionally, nodes have a `category` field that includes **project** as an option. The categorization determines what icon is displayed with the node on the OSF, and helps with search organization. Projects (top-level nodes) may have a category other than project, and components (children) may have a category of **project**.\n#### Required\nRequired fields for creating a node include:\n\n&nbsp;&nbsp;&nbsp;&nbsp`title`\n\n&nbsp;&nbsp;&nbsp;&nbsp`category`\n\nNote: Nodes default to **private** unless the `public` field is explicitly set to **true** in the request payload.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
                  'analysis',
                  'communication',
                  'data',
                  'hypothesis',
                  'instrumentation',
                  'methods and measures',
                  'procedure',
                  'project',
                  'software',
                  'other',
                ])
                .meta({
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                }),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the node.', readOnly: false })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
            })
            .meta({ description: 'The properties of the node entity.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              html: z
                .url()
                .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              draft_registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_from: z
                .string()
                .meta({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                })
                .exactOptional(),
              preprints: z
                .string()
                .meta({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                })
                .exactOptional(),
              registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_node: z
                .string()
                .meta({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the node entity (`nodes`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
    ),
  getNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/',
      tags: ['Nodes'],
      summary: 'Retrieve a node',
      description:
        'Retrieves the details of a given node (project or component).\n#### Permissions\nOnly project contributors may retrieve the details of a private node. Attempting to retreive a private node for which you are not a contributor will result in a **403 Forbidden** response.\n\nAuthentication is not required to view the details of a public node, as public nodes give read-only access to everyone.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string() })),
  deleteNodesNodeId: oc
    .route({
      method: 'DELETE',
      path: '/nodes/{node_id}/',
      tags: ['Nodes'],
      summary: 'Delete a node',
      description:
        '\nPermanently deletes a node. This action cannot be undone.\n#### Permissions\nOnly project administrators may delete a node. Attempting to delete a node for which you are not an administrator will result in a **403 Forbidden** response.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ node_id: z.string() })),
  patchNodesNodeId: oc
    .route({
      method: 'PATCH',
      path: '/nodes/{node_id}/',
      tags: ['Nodes'],
      summary: 'Update a node',
      description:
        'Updates a node by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nNodes can be updated with either a **PUT** or **PATCH** request. The `title` and `category` fields are mandatory in a **PUT** request, and optional in a **PATCH**.\n#### Permissions\nOnly write contributors may update a node. Attempting to update a node for which you do not have write access will result in a **403 Forbidden** response.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdAddons: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/addons/',
      tags: ['Nodes'],
      summary: 'List all addons',
      description:
        "\nA paginated list of addons connected to the given node or project.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of at most 10 addon objects. Each resource in the array is a separate addon object and contains the full representation of the addon, meaning additional requests to a addon's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdAddonsProvider: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/addons/{provider}/',
      tags: ['Nodes'],
      summary: 'Retrieve an addon',
      description:
        'Retrieve details of an individual addon connected to this node.\n#### Permissions\nNodeSettings that are attached to public nodes will give read-only access to everyone. Private nodes require explicit read permission. Write and admin access are the same for public and private nodes. Administrators on a parent node have implicit read permissions for all child nodes.\nAny users with write or admin access to the node are able to deauthorize an enabled addon, but only the addon authorizer is able to change the configuration (i.e. selected folder) of an already-configured NodeSettings entity.\n#### Returns\nReturns a JSON object with a `data` key containing the details of the requested addon, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string(), provider: z.string() })),
  patchNodesNodeIdAddonsProvider: oc
    .route({
      method: 'PATCH',
      path: '/nodes/{node_id}/addons/{provider}/',
      tags: ['Nodes'],
      summary: 'Update an addon',
      description:
        'Updates a node addon by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nNode addon can be updated with either a **PUT** or **PATCH** request. The `external_account_id`, `enabled`, and `folder_id` fields are mandatory in a **PUT**, and optional in **PATCH**. Non-string values will be accepted and stringified, however we make no promises about the stringification output.\n\nTo delete or deauthorize a node addon, issue a **PUT** with all fields set to `null` or `False`, or a **PATCH** with enabled set `False`.\n#### Permissions\nNodeSettings that are attached to public nodes will give read-only access to everyone. Private nodes require explicit read permission. Write and admin access are the same for public and private nodes. Administrators on a parent node have implicit read permissions for all child nodes.\nAny users with write or admin access to the node are able to deauthorize an enabled addon, but only the addon authorizer is able to change the configuration (i.e. selected folder) of an already-configured NodeSettings entity.\n\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node addon, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string(), provider: z.string() })),
  getNodesNodeIdAddonsProviderFolders: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/addons/{provider}/folders/',
      tags: ['Nodes'],
      summary: 'List all addon folders',
      description:
        "\nA paginated list of folders retrieved from the associated third-party (provider) service.\n#### Permissions\nFolders are visible only to the user that authorized the addon.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of addon folder objects. Each resource in the array is a separate addon folder object and contains the full representation of the addon folder, meaning additional requests to a addon folder's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
    })
    .input(z.object({ node_id: z.string(), provider: z.string() })),
  getNodesNodeIdChildren: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/children/',
      tags: ['Nodes'],
      summary: 'List all child nodes',
      description:
        "\nA paginated list of the next level child nodes for the given node. The returned nodes are sorted by their `date_modified`, with the most recently updated child nodes appearing first.\n\nThe list will include child nodes that are public, as well as child nodes that are private, if the authenticated user has permission to view them.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 child nodes. If the given node has zero child nodes, the `data` key will contain an empty array. Each resource in the array is a separate node object and contains the full representation of the child node, meaning additional requests to the child node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/children/?filter[title]=reproducibility.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.",
    })
    .input(z.object({ node_id: z.string() })),
  postNodesNodeIdChildren: oc
    .route({
      method: 'POST',
      path: '/nodes/{node_id}/children/',
      tags: ['Nodes'],
      summary: 'Create a child node',
      description:
        'Creates a new child node.\n\nNote: Creating a child node via this endpoint will function the same as creating a node via the node list endpoint, but the child node will have the given node set as its parent.\n#### Permissions\nOnly write contributors may create children nodes.\n#### Required\nRequired fields for creating a node include:\n\n&nbsp;&nbsp;&nbsp;&nbsp`title`\n\n&nbsp;&nbsp;&nbsp;&nbsp`category`\n\nNote: nodes default to **private** unless the `public` field is explicitly set to **true** in the request payload.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
    })
    .input(
      z.object({
        node_id: z.string(),
        attributes: z
          .object({
            category: z
              .enum([
                'analysis',
                'communication',
                'data',
                'hypothesis',
                'instrumentation',
                'methods and measures',
                'procedure',
                'project',
                'software',
                'other',
              ])
              .meta({
                description: 'The category of the node, as selected by project contributors.',
                readOnly: false,
              }),
            collection: z
              .boolean()
              .meta({
                description:
                  'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_can_comment: z
              .boolean()
              .meta({
                description:
                  'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_permissions: z
              .array(z.string())
              .meta({
                description:
                  'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              })
              .exactOptional(),
            date_created: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_modified: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the node.', readOnly: false })
              .exactOptional(),
            fork: z
              .boolean()
              .meta({
                description: 'Whether or not this node represents a fork of another node.',
                readOnly: true,
              })
              .exactOptional(),
            forked_date: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            node_license: z
              .string()
              .meta({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                readOnly: false,
              })
              .exactOptional(),
            preprint: z
              .boolean()
              .meta({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description:
                  'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                readOnly: false,
              })
              .exactOptional(),
            registration: z
              .boolean()
              .meta({
                description:
                  'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description:
                  'A list of strings that describe this node, as entered by project contributors.',
                readOnly: false,
              })
              .exactOptional(),
            template_from: z
              .string()
              .meta({
                description:
                  'The unique ID of the node from which this node was templated, if this node was created from a template.',
                readOnly: false,
              })
              .exactOptional(),
            title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
          })
          .meta({ description: 'The properties of the node entity.', readOnly: false }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
          .exactOptional(),
        links: z
          .object({
            html: z
              .url()
              .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'A link to the canonical API endpoint of this node.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the node entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            affiliated_institutions: z
              .string()
              .meta({
                description: 'A link to the list of institutions this node is affiliated with.',
                readOnly: true,
              })
              .exactOptional(),
            children: z
              .string()
              .meta({
                description: "A link to the list of this node's children (components).",
                readOnly: true,
              })
              .exactOptional(),
            citation: z
              .string()
              .meta({ description: 'A link to the citation details of this node.', readOnly: true })
              .exactOptional(),
            comments: z
              .string()
              .meta({ description: 'A link to the list of comments on this node.', readOnly: true })
              .exactOptional(),
            contributors: z
              .string()
              .meta({
                description: 'A link to the list of contributors on this node.',
                readOnly: true,
              })
              .exactOptional(),
            draft_registrations: z
              .string()
              .meta({
                description:
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                readOnly: true,
              })
              .exactOptional(),
            files: z
              .string()
              .meta({
                description:
                  'A link to the list of storage providers that have been enabled on this node.',
                readOnly: true,
              })
              .exactOptional(),
            forked_from: z
              .string()
              .meta({
                description:
                  'A link to the node which this node was forked from, if this node is a fork.',
                readOnly: true,
              })
              .exactOptional(),
            forks: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are forks of this node.',
                readOnly: true,
              })
              .exactOptional(),
            identifiers: z
              .string()
              .meta({
                description:
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                readOnly: true,
              })
              .exactOptional(),
            license: z
              .string()
              .meta({
                description: 'A link to the license that has been applied to this node.',
                readOnly: true,
              })
              .exactOptional(),
            linked_nodes: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are linked to the current node.',
                readOnly: true,
              })
              .exactOptional(),
            logs: z
              .string()
              .meta({
                description: 'A link to the list of log actions pertaining to this node.',
                readOnly: true,
              })
              .exactOptional(),
            node_links: z
              .string()
              .meta({
                description:
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              })
              .exactOptional(),
            parent: z
              .string()
              .meta({
                description:
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                readOnly: true,
              })
              .exactOptional(),
            preprints: z
              .string()
              .meta({
                description: 'A link to the list of preprints that this node relates to.',
                readOnly: true,
              })
              .exactOptional(),
            registrations: z
              .string()
              .meta({
                description:
                  'A link to the list of registrations that have been created from this node.',
                readOnly: true,
              })
              .exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                readOnly: true,
              })
              .exactOptional(),
            template_node: z
              .string()
              .meta({
                description:
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                readOnly: true,
              })
              .exactOptional(),
            view_only_links: z
              .string()
              .meta({
                description:
                  'A link to the list of view only links that have been created for this node.',
                readOnly: true,
              })
              .exactOptional(),
            wikis: z
              .string()
              .meta({
                description: 'A link to the list of wiki pages for this node.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the node entity.',
            readOnly: false,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
      }),
    ),
  getNodesNodeIdCitation: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/citation/',
      tags: ['Nodes'],
      summary: 'Retrieve citation details',
      description:
        'The citation details for a node, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the node citation.',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdCitationStyleId: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/citation/{style_id}/',
      tags: ['Nodes'],
      summary: 'Retrieve a styled citation',
      description:
        'The citation for a node in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the node citation, in the requested style.',
    })
    .input(z.object({ style_id: z.string(), node_id: z.string() })),
  getNodesNodeIdComments: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/comments/',
      tags: ['Nodes'],
      summary: 'List all comments',
      description:
        '\nA paginated list of comments related to a given node.\n\nThe returned comments are sorted by their creation date, with the most recent comments appearing first.\n#### Permissions\nComments on public nodes are given read-only access to everyone.\n\nIf the node comment-level is `private`, only contributors have permission to comment.\n\nIf the comment-level is `public`, any logged-in OSF user can comment.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include comments that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/comments/?filter[target_id]=jg7sezmdnt93\n\nNodes may be filtered by their `deleted`, `target_id`, `date_created`, `date_modified`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting `true` or `false` in the query will cause the match to fail.',
    })
    .input(z.object({ node_id: z.string() })),
  postNodesNodeIdComments: oc
    .route({
      method: 'POST',
      path: '/nodes/{node_id}/comments/',
      tags: ['Nodes'],
      summary: 'Create a comment',
      description:
        'Create a comment on a given node overview page or a reply to a comment on that node.\n\nTo create a comment on the node overview page, the target `type` would be "nodes" and the target `id` would be the node `id`.\n\nTo reply to a comment on this node, the target `type` would be "comments" and the target `id` would be the `id` of the comment to reply to.\n#### Required\nA relationship object with a `data` key, containing the target (`comments` or `nodes`) type and a target `id` is required.\nIn addition, the `content` attribute describing the relationship between the node and the comment is required.\n#### Returns\nReturns a JSON object with a data key containing the representation of the new comment, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        node_id: z.string(),
        attributes: z
          .object({
            can_edit: z
              .boolean()
              .meta({
                description: 'Whether or not the current user has permission to edit this comment',
                readOnly: true,
              })
              .exactOptional(),
            content: z
              .string()
              .meta({ description: 'The content of the comment.', readOnly: false })
              .exactOptional(),
            date_created: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the comment was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_modified: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            deleted: z
              .boolean()
              .meta({ description: 'Whether or not the comment is deleted.', readOnly: true })
              .exactOptional(),
            has_children: z
              .boolean()
              .meta({ description: 'Whether or not the comment has replies.', readOnly: true })
              .exactOptional(),
            has_report: z
              .boolean()
              .meta({
                description: 'Whether or not the comment the current user reported this as spam.',
                readOnly: true,
              })
              .exactOptional(),
            is_abuse: z
              .boolean()
              .meta({
                description: 'Whether or not the comment is flagged or confirmed spam.',
                readOnly: true,
              })
              .exactOptional(),
            is_ham: z
              .boolean()
              .meta({
                description: 'Whether or not an admin checked the legitimacy of this comment.',
                readOnly: true,
              })
              .exactOptional(),
            modified: z
              .boolean()
              .meta({ description: 'Whether or not the comment has been edited.', readOnly: true })
              .exactOptional(),
            page: z
              .string()
              .meta({
                description:
                  'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the comment entity.', readOnly: false })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The identifier of the comment entity.', readOnly: true }),
        links: z
          .object({
            self: z
              .url()
              .meta({ description: 'A link to the detail page for the comment.', readOnly: true })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the comment entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            node: z
              .url()
              .meta({
                description: 'A relationship to the node the comment is on.',
                readOnly: true,
              })
              .exactOptional(),
            replies: z
              .url()
              .meta({
                description: 'A relationship to the replies to the comment.',
                readOnly: true,
              })
              .exactOptional(),
            reports: z
              .url()
              .meta({
                description: 'A relationship to the reports connected to the comment.',
                readOnly: true,
              })
              .exactOptional(),
            target: z
              .url()
              .meta({ description: 'A relationship to the target of the comment.', readOnly: true })
              .exactOptional(),
            user: z
              .url()
              .meta({
                description: 'A relationship to the user who created the comment.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the comment entity.',
            readOnly: false,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the comment entity (`comments`).',
            readOnly: true,
          })
          .exactOptional(),
      }),
    ),
  getNodesNodeIdContributors: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/contributors/',
      tags: ['Nodes'],
      summary: 'List all contributors',
      description:
        'A paginated list of the node\'s contributors, sorted by their index.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
    })
    .input(z.object({ node_id: z.string() })),
  postNodesNodeIdContributors: oc
    .route({
      method: 'POST',
      path: '/nodes/{node_id}/contributors/',
      tags: ['Nodes'],
      summary: 'Create a contributor',
      description:
        'Adds a contributor to a node, effectively creating a relationship between the node and a user.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a node.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\n\nAll attributes describing the relationship between the node and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        node_id: z.string(),
        attributes: z
          .object({
            bibliographic: z
              .boolean()
              .meta({
                description:
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                readOnly: false,
              })
              .exactOptional(),
            index: z
              .int()
              .meta({
                description:
                  'The position of this contributor in the list of project contributors and in project citations.',
                readOnly: false,
              })
              .exactOptional(),
            permission: z
              .enum(['read', 'write', 'admin'])
              .meta({
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
              })
              .exactOptional(),
            unregistered_contributor: z
              .string()
              .meta({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the contributor entity.', readOnly: false })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
            readOnly: true,
          })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            node: z
              .string()
              .meta({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            user: z
              .string()
              .meta({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: false,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
      }),
    ),
  getNodesNodeIdContributorsUserId: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/contributors/{user_id}/',
      tags: ['Nodes'],
      summary: 'Retrieve a contributor',
      description:
        'Retrieves the details of a given contributor.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string(), user_id: z.string() })),
  deleteNodesNodeIdContributorsUserId: oc
    .route({
      method: 'DELETE',
      path: '/nodes/{node_id}/contributors/{user_id}/',
      tags: ['Nodes'],
      summary: 'Delete a contributor',
      description:
        'Removes a contributor from a node. This request only removes the relationship between the node and the user, it does not delete the user itself.\n\nA node must always have at least one admin, and attempting to remove the only admin from a node will result in a **400 Bad Request** response.\n#### Permissions\nA user can remove themselves as a node contributor. Otherwise, only project administrators can remove contributors.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ node_id: z.string(), user_id: z.string() })),
  patchNodesNodeIdContributorsUserId: oc
    .route({
      method: 'PATCH',
      path: '/nodes/{node_id}/contributors/{user_id}/',
      tags: ['Nodes'],
      summary: 'Update a contributor',
      description:
        'Updates a contributor by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nContributors can be updated with either a **PUT** or **PATCH** request. Since this endpoint has no mandatory attributes, PUT and PATCH are functionally the same.\n#### Permissions\nOnly project administrators can update the contributors on a node.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nIf the given user is not already in the contributor list, a 404 Not Found error will be returned. A node must always have at least one admin, and any attempt to downgrade the permissions of a sole admin will result in a 400 Bad Request error.',
    })
    .input(
      z.object({
        node_id: z.string(),
        user_id: z.string(),
        attributes: z
          .object({
            bibliographic: z
              .boolean()
              .meta({
                description:
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                readOnly: false,
              })
              .exactOptional(),
            index: z
              .int()
              .meta({
                description:
                  'The position of this contributor in the list of project contributors and in project citations.',
                readOnly: false,
              })
              .exactOptional(),
            permission: z
              .enum(['read', 'write', 'admin'])
              .meta({
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
              })
              .exactOptional(),
            unregistered_contributor: z
              .string()
              .meta({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the contributor entity.', readOnly: false })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
            readOnly: true,
          })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            node: z
              .string()
              .meta({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            user: z
              .string()
              .meta({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: false,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
      }),
    ),
  getNodesNodeIdDraftRegistrations: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/draft_registrations/',
      tags: ['Nodes'],
      summary: 'List all draft registrations',
      description:
        "A paginated list of all of the draft registrations of a given node.\n\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view draft registrations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 draft registrations. Each resource in the array is a separate draft registration object and contains the full representation of the draft registration, meaning additional requests to a draft registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
    })
    .input(z.object({ node_id: z.string() })),
  postNodesNodeIdDraftRegistrations: oc
    .route({
      method: 'POST',
      path: '/nodes/{node_id}/draft_registrations/',
      tags: ['Nodes'],
      summary: 'Create a draft registration based on your current project Node.',
      description:
        "Initiate a draft registration of the current node.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view create registrations.\n#### Required\nRequired fields for creating a draft registration include:\n\n&nbsp;&nbsp;&nbsp;&nbsp;`schema_id`\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      successStatus: 201,
    })
    .input(
      z.object({
        node_id: z.string(),
        attributes: z
          .object({
            category: z
              .string()
              .meta({ description: 'The category of the Draft Registration.', readOnly: false })
              .exactOptional(),
            current_user_permissions: z
              .array(z.string())
              .meta({
                description: 'The current users permission level for the Draft Registration.',
                readOnly: true,
              })
              .exactOptional(),
            datetime_initiated: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            datetime_updated: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Draft Registration.', readOnly: false })
              .exactOptional(),
            has_project: z
              .boolean()
              .meta({
                description:
                  'This indicates whether a Draft Registration was branched from a project.',
                readOnly: true,
              })
              .exactOptional(),
            node_license: z
              .object({
                copyright_holders: z
                  .array(
                    z
                      .string()
                      .meta({
                        description: 'A copyright holders for the license.',
                        readOnly: true,
                      }),
                  )
                  .meta({
                    description: 'A list of names of copyright holders for the license.',
                    readOnly: false,
                  })
                  .exactOptional(),
                year: z
                  .int()
                  .meta({ description: 'The year the copyright was made.', readOnly: false })
                  .exactOptional(),
              })
              .exactOptional(),
            registration_metadata: z
              .object({})
              .meta({
                description: 'This is a legacy format for `registration_responses`.',
                readOnly: false,
              })
              .exactOptional(),
            registration_responses: z
              .object({})
              .meta({
                description:
                  'A dictionary of question IDs and responses from the registration schema.',
                readOnly: false,
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description: 'The searchable tags of the Draft Registration.',
                readOnly: false,
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The title of the Draft Registration.', readOnly: false })
              .exactOptional(),
          })
          .meta({
            description: 'The properties of the Draft Registration entity.',
            readOnly: false,
          }),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the draft registration entity.',
            readOnly: true,
          }),
        links: z
          .object({
            html: z
              .url()
              .meta({
                description: "A link to the draft registration's page on the OSF.",
                readOnly: true,
              }),
          })
          .meta({
            description: 'URLs to alternative representations of the draft registration entity.',
            readOnly: true,
          }),
        relationships: z
          .object({
            branched_from: z
              .string()
              .meta({
                description: 'A link to the node that this draft registration was created from.',
                readOnly: true,
              })
              .exactOptional(),
            initiator: z
              .string()
              .meta({
                description: 'A link to the user who initiated the draft registration.',
                readOnly: true,
              })
              .exactOptional(),
            registration_schema: z
              .string()
              .meta({
                description:
                  'A link to the detailed registration schema that this draft conforms to.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description:
              'The type identifier of the draft registration entity (`draft_registrations`).',
            readOnly: true,
          }),
      }),
    ),
  getNodesNodeIdDraftRegistrationsDraftId: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/draft_registrations/{draft_id}/',
      tags: ['Draft Registrations'],
      summary: 'Retrieve a Draft Registration',
      description:
        "Retrieve the details of a given draft registration.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ node_id: z.string(), draft_id: z.string() })),
  deleteNodesNodeIdDraftRegistrationsDraftId: oc
    .route({
      method: 'DELETE',
      path: '/nodes/{node_id}/draft_registrations/{draft_id}/',
      tags: ['Nodes'],
      summary: 'Delete a draft registration',
      description:
        'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly project administrators may delete draft registrations.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      successStatus: 204,
    })
    .input(z.object({ node_id: z.string(), draft_id: z.string() })),
  patchNodesNodeIdDraftRegistrationsDraftId: oc
    .route({
      method: 'PATCH',
      path: '/nodes/{node_id}/draft_registrations/{draft_id}/',
      tags: ['Nodes'],
      summary: 'Update a draft registration',
      description:
        'Updates a draft registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nDraft Registrations contain Registration questions that will become part of the Registration. Answer the questions in the draft registration supplement by sending update requests until you are ready to submit the draft.\n\nThe registration supplement of a draft registration cannot be updated after the draft has been created.\n\nWhen updating a draft registration, `registration_metadata` is required. It must be a dictionary with keys as question ids in the registration form, and values as nested dictionaries matching the specific format in the [registration schema](TODO: link me pls).\n\nIf a question is multiple-choice, the question response must exactly match one of the possible choices.\n#### Permissions\nOnly project administrators may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(
      z.object({
        node_id: z.string(),
        draft_id: z.string(),
        attributes: z
          .object({
            category: z
              .string()
              .meta({ description: 'The category of the Draft Registration.', readOnly: false })
              .exactOptional(),
            current_user_permissions: z
              .array(z.string())
              .meta({
                description: 'The current users permission level for the Draft Registration.',
                readOnly: true,
              })
              .exactOptional(),
            datetime_initiated: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            datetime_updated: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Draft Registration.', readOnly: false })
              .exactOptional(),
            has_project: z
              .boolean()
              .meta({
                description:
                  'This indicates whether a Draft Registration was branched from a project.',
                readOnly: true,
              })
              .exactOptional(),
            node_license: z
              .object({
                copyright_holders: z
                  .array(
                    z
                      .string()
                      .meta({
                        description: 'A copyright holders for the license.',
                        readOnly: true,
                      }),
                  )
                  .meta({
                    description: 'A list of names of copyright holders for the license.',
                    readOnly: false,
                  })
                  .exactOptional(),
                year: z
                  .int()
                  .meta({ description: 'The year the copyright was made.', readOnly: false })
                  .exactOptional(),
              })
              .exactOptional(),
            registration_metadata: z
              .object({})
              .meta({
                description: 'This is a legacy format for `registration_responses`.',
                readOnly: false,
              })
              .exactOptional(),
            registration_responses: z
              .object({})
              .meta({
                description:
                  'A dictionary of question IDs and responses from the registration schema.',
                readOnly: false,
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description: 'The searchable tags of the Draft Registration.',
                readOnly: false,
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The title of the Draft Registration.', readOnly: false })
              .exactOptional(),
          })
          .meta({
            description: 'The properties of the Draft Registration entity.',
            readOnly: false,
          }),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the draft registration entity.',
            readOnly: true,
          }),
        links: z
          .object({
            html: z
              .url()
              .meta({
                description: "A link to the draft registration's page on the OSF.",
                readOnly: true,
              }),
          })
          .meta({
            description: 'URLs to alternative representations of the draft registration entity.',
            readOnly: true,
          }),
        relationships: z
          .object({
            branched_from: z
              .string()
              .meta({
                description: 'A link to the node that this draft registration was created from.',
                readOnly: true,
              })
              .exactOptional(),
            initiator: z
              .string()
              .meta({
                description: 'A link to the user who initiated the draft registration.',
                readOnly: true,
              })
              .exactOptional(),
            registration_schema: z
              .string()
              .meta({
                description:
                  'A link to the detailed registration schema that this draft conforms to.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description:
              'The type identifier of the draft registration entity (`draft_registrations`).',
            readOnly: true,
          }),
      }),
    ),
  getNodesNodeIdFiles: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/files/',
      tags: ['Nodes'],
      summary: 'List all storage providers',
      description:
        'List of all storage providers that are configured for this node\n\nUsers of the OSF may access their data on a [number of cloud-storage services](https://api.osf.io/v2/#storage-providers) that have integrations with the OSF. We call these **providers**. By default, every node has access to the OSF-provided storage but may use as many of the supported providers as desired.\n\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nNote: In the OSF filesystem model, providers are treated as folders, but with special properties that distinguish them from regular folders. Every provider folder is considered a root folder, and may not be deleted through the regular file API.',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdFilesProvidersProvider: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/files/providers/{provider}/',
      tags: ['Nodes'],
      summary: 'Retrieve a storage provider',
      description:
        'Retrieves the details of a storage provider enabled on this node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string(), provider: z.string() })),
  getNodesNodeIdFilesProvider: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/files/{provider}/',
      tags: ['Nodes'],
      summary: 'List all node files',
      description:
        "List of all the files/folders that are attached to your project for a given storage provider.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object and contains the full representation of the file.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\n\nYou can optionally request that the response only include files that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/files/osfstorage/?filter[kind]=file\n\nNode files may be filtered by `id`, `name`, `node`, `kind`, `path`, `provider`, `size`, and `last_touched`.\n\n### Waterbutler API actions\n\nFiles can be modified through the Waterbutler API routes found in `links` (`new_folder`, `move`, `upload`, `download`, and `delete`).\n\n#### Download (files)\n\nTo download a file, issue a GET request against the download link. The response will have the Content-Disposition header set, which will will trigger a download in a browser.\n\n#### Create Subfolder (folders)\n\nYou can create a subfolder of an existing folder by issuing a PUT request against the new_folder link. The ?kind=folder portion of the query parameter is already included in the new_folder link. The name of the new subfolder should be provided in the name query parameter. The response will contain a WaterButler folder entity. If a folder with that name already exists in the parent directory, the server will return a 409 Conflict error response.\n\n#### Upload New File (folders)\n\nTo upload a file to a folder, issue a PUT request to the folder's upload link with the raw file data in the request body, and the kind and name query parameters set to 'file' and the desired name of the file. The response will contain a WaterButler file entity that describes the new file. If a file with the same name already exists in the folder, the server will return a 409 Conflict error response.\n\n#### Update Existing File (file)\n\nTo update an existing file, issue a PUT request to the file's upload link with the raw file data in the request body and the kind query parameter set to \"file\". The update action will create a new version of the file. The response will contain a WaterButler file entity that describes the updated file.\n\n#### Rename (files, folders)\n\nTo rename a file or folder, issue a POST request to the move link with the action body parameter set to \"rename\" and the rename body parameter set to the desired name. The response will contain either a folder entity or file entity with the new name.\n\n#### Move & Copy (files, folders)\n\nMove and copy actions both use the same request structure, a POST to the move url, but with different values for the action body parameters. The path parameter is also required and should be the OSF path attribute of the folder being written to. The rename and conflict parameters are optional. If you wish to change the name of the file or folder at its destination, set the rename parameter to the new name. The conflict param governs how name clashes are resolved. Possible values are replace and keep. replace is the default and will overwrite the file that already exists in the target folder. keep will attempt to keep both by adding a suffix to the new file's name until it no longer conflicts. The suffix will be ' (x)' where x is a increasing integer starting from 1. This behavior is intended to mimic that of the OS X Finder. The response will contain either a folder entity or file entity with the new name.\nFiles and folders can also be moved between nodes and providers. The resource parameter is the id of the node under which the file/folder should be moved. It must agree with the path parameter, that is the path must identify a valid folder under the node identified by resource. Likewise, the provider parameter may be used to move the file/folder to another storage provider, but both the resource and path parameters must belong to a node and folder already extant on that provider. Both resource and provider default to the current node and providers.\nIf a moved/copied file is overwriting an existing file, a 200 OK response will be returned. Otherwise, a 201 Created will be returned.\n\n#### Delete (file, folders)\n\nTo delete a file or folder send a DELETE request to the delete link. Nothing will be returned in the response body.",
    })
    .input(z.object({ node_id: z.string(), provider: z.string() })),
  getNodesNodeIdFilesProviderPath: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/files/{provider}/{path}/',
      tags: ['Nodes'],
      summary: 'Retrieve a file',
      description:
        'Retrieves the details of a file attached to given node (project or component) for the given storage provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ node_id: z.string(), provider: z.string(), path: z.string() })),
  getNodesNodeIdForks: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/forks/',
      tags: ['Nodes'],
      summary: 'List all forks of this node',
      description:
        "\nA paginated list of the current node's forks. The returned fork nodes are sorted by their `forked_date`, with the most recently forked nodes appearing first.\n\nForking a project creates a copy of an existing node and all of its contents. The fork always points back to the original node, forming a network of nodes.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 forked nodes. If the current node has zero forked nodes, the `data` key will contain an empty array. Each resource in the array is a separate node object and contains the full representation of the forked node, meaning additional requests to the forked node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.",
    })
    .input(z.object({ node_id: z.string() })),
  postNodesNodeIdForks: oc
    .route({
      method: 'POST',
      path: '/nodes/{node_id}/forks/',
      tags: ['Nodes'],
      summary: 'Create a fork of this node',
      description:
        "Creates a fork of the given node.\n\nForking a project creates a copy of an existing node and all of its contents. The fork always points back to the original node, forming a network of nodes.\n\nYou might use a fork to copy another's work to build on and extend. For example, a professor may create an OSF project of materials for individual student use. Each student forks the project to have his or her own copy of the materials to start his/her own work.\n\nWhen creating a fork, your fork will only contain public components of the current node and components for which you are a contributor. Private components that you do not have access to will not be forked.\n#### Required\nThere are no required attributes when creating a fork, as all of the forked node's attributes will be copied from the current node.\n\nThe `title` field is optional, with the default title being \"Fork of \" prepended to the current node's title.\n#### Returns\nReturns a JSON object with a `data` key containing the complete srepresentation of the forked node, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      successStatus: 201,
    })
    .input(
      z.object({
        node_id: z.string(),
        attributes: z
          .object({
            category: z
              .enum([
                'analysis',
                'communication',
                'data',
                'hypothesis',
                'instrumentation',
                'methods and measures',
                'procedure',
                'project',
                'software',
                'other',
              ])
              .meta({
                description: 'The category of the node, as selected by project contributors.',
                readOnly: false,
              }),
            collection: z
              .boolean()
              .meta({
                description:
                  'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_can_comment: z
              .boolean()
              .meta({
                description:
                  'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_permissions: z
              .array(z.string())
              .meta({
                description:
                  'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              })
              .exactOptional(),
            date_created: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_modified: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the node.', readOnly: false })
              .exactOptional(),
            fork: z
              .boolean()
              .meta({
                description: 'Whether or not this node represents a fork of another node.',
                readOnly: true,
              })
              .exactOptional(),
            forked_date: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            node_license: z
              .string()
              .meta({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                readOnly: false,
              })
              .exactOptional(),
            preprint: z
              .boolean()
              .meta({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description:
                  'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                readOnly: false,
              })
              .exactOptional(),
            registration: z
              .boolean()
              .meta({
                description:
                  'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description:
                  'A list of strings that describe this node, as entered by project contributors.',
                readOnly: false,
              })
              .exactOptional(),
            template_from: z
              .string()
              .meta({
                description:
                  'The unique ID of the node from which this node was templated, if this node was created from a template.',
                readOnly: false,
              })
              .exactOptional(),
            title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
          })
          .meta({ description: 'The properties of the node entity.', readOnly: false }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
          .exactOptional(),
        links: z
          .object({
            html: z
              .url()
              .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'A link to the canonical API endpoint of this node.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the node entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            affiliated_institutions: z
              .string()
              .meta({
                description: 'A link to the list of institutions this node is affiliated with.',
                readOnly: true,
              })
              .exactOptional(),
            children: z
              .string()
              .meta({
                description: "A link to the list of this node's children (components).",
                readOnly: true,
              })
              .exactOptional(),
            citation: z
              .string()
              .meta({ description: 'A link to the citation details of this node.', readOnly: true })
              .exactOptional(),
            comments: z
              .string()
              .meta({ description: 'A link to the list of comments on this node.', readOnly: true })
              .exactOptional(),
            contributors: z
              .string()
              .meta({
                description: 'A link to the list of contributors on this node.',
                readOnly: true,
              })
              .exactOptional(),
            draft_registrations: z
              .string()
              .meta({
                description:
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                readOnly: true,
              })
              .exactOptional(),
            files: z
              .string()
              .meta({
                description:
                  'A link to the list of storage providers that have been enabled on this node.',
                readOnly: true,
              })
              .exactOptional(),
            forked_from: z
              .string()
              .meta({
                description:
                  'A link to the node which this node was forked from, if this node is a fork.',
                readOnly: true,
              })
              .exactOptional(),
            forks: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are forks of this node.',
                readOnly: true,
              })
              .exactOptional(),
            identifiers: z
              .string()
              .meta({
                description:
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                readOnly: true,
              })
              .exactOptional(),
            license: z
              .string()
              .meta({
                description: 'A link to the license that has been applied to this node.',
                readOnly: true,
              })
              .exactOptional(),
            linked_nodes: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are linked to the current node.',
                readOnly: true,
              })
              .exactOptional(),
            logs: z
              .string()
              .meta({
                description: 'A link to the list of log actions pertaining to this node.',
                readOnly: true,
              })
              .exactOptional(),
            node_links: z
              .string()
              .meta({
                description:
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              })
              .exactOptional(),
            parent: z
              .string()
              .meta({
                description:
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                readOnly: true,
              })
              .exactOptional(),
            preprints: z
              .string()
              .meta({
                description: 'A link to the list of preprints that this node relates to.',
                readOnly: true,
              })
              .exactOptional(),
            registrations: z
              .string()
              .meta({
                description:
                  'A link to the list of registrations that have been created from this node.',
                readOnly: true,
              })
              .exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                readOnly: true,
              })
              .exactOptional(),
            template_node: z
              .string()
              .meta({
                description:
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                readOnly: true,
              })
              .exactOptional(),
            view_only_links: z
              .string()
              .meta({
                description:
                  'A link to the list of view only links that have been created for this node.',
                readOnly: true,
              })
              .exactOptional(),
            wikis: z
              .string()
              .meta({
                description: 'A link to the list of wiki pages for this node.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the node entity.',
            readOnly: false,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
      }),
    ),
  getNodesNodeIdIdentifiers: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/identifiers/',
      tags: ['Nodes'],
      summary: 'List all identifiers',
      description:
        'List all identifiers associated with a given node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of identifiers. Each resource in the array is a separate identifier object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/identifiers/?filter[category]=ark\n\nIdentifiers may be filtered by their `category` e.g `ark` or `doi`.',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdInstitutions: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/institutions/',
      tags: ['Nodes'],
      summary: 'List all institutions',
      description:
        'List of all institutions affiliated with this node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 affilited institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdLinkedNodes: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/linked_nodes/',
      tags: ['Nodes'],
      summary: 'List all linked nodes',
      description:
        'List of all nodes linked to the given node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/?filter[title]=reproducibility.\n\nNodes may be filtered by their `title`, `category`, `description`, `public`, `registration`, or `tags`. `title`, `description`, and `category` are string fields and will be filteres using simple substring matching. `public`, `registration` are boolean and can be filtered using truthy values, such as `true`, `false`, `0`, `1`. `tags` is an array of simple strings.',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdLogs: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/logs/',
      tags: ['Nodes'],
      summary: 'List all logs',
      description:
        "A paginated list of all logs associated with a given node.\n\nThe returned logs are sorted by their `date`, with the most recents logs appearing first.\n\nThis list includes the logs of the specified node as well as the logs of that node's children to which the current user has read-only access.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 logs. Each resource in the array is a separate logs object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include logs that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/logs/?filter[action]=made_private.\n\nNodes may be filtered by their `action`, and `date`.",
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdPreprints: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/preprints/',
      tags: ['Nodes'],
      summary: 'List all preprints',
      description:
        'A paginated list of preprints related to a given node. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n\n**Note: This API endpoint is under active development, and is subject to change in the future.**\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdRegistrations: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/registrations/',
      tags: ['Nodes'],
      summary: 'List all registrations',
      description:
        'List of all registrations of the given node.\n#### Returns\n\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 registrations. Each resource in the array is a separate registrations object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include registrations that match your filters by utilizing the filter query parameter, e.g. https://api.osf.io/v2/registrations/?filter[title]=open.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.',
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdViewOnlyLinks: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/view_only_links/',
      tags: ['Nodes'],
      summary: 'List all view only links',
      description:
        "List of view only links on a node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 view only links. Each resource in the array is a view only link object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Permissions\n\nView only links on a node, public or private, are readable and writeable only by users that are administrators on the node.\n\n#### Filtering\n\nYou can optionally request that the response only include view only links that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/view_only_links/?filter[anonymous]=true.\n\nView Only Links may be filtered based on their `name`, `anonymous` and `date_created` fields. Possible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
    })
    .input(z.object({ node_id: z.string() })),
  getNodesNodeIdViewOnlyLinksLinkId: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/view_only_links/{link_id}/',
      tags: ['Nodes'],
      summary: 'Retrieve a view only link',
      description:
        'Retrieves the details of a view only link on a node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Permissions\n\nView only links on a node, public or private, are readable and writeable only by users that are administrators on the node.',
    })
    .input(z.object({ node_id: z.string(), link_id: z.string() })),
  getNodesNodeIdWikis: oc
    .route({
      method: 'GET',
      path: '/nodes/{node_id}/wikis/',
      tags: ['Nodes'],
      summary: 'List all wikis',
      description:
        "List of wiki pages on a node.\n#### Returns\nPaginated list of the node's current wiki page versions ordered by their date_modified. Each resource contains the full representation of the wiki, meaning additional requests to an individual wiki's detail view are not necessary.\n\nNote that if an anonymous view_only key is being used, the user relationship will not be exposed.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nWiki pages can be filtered based on their `name` and `date_modified` fields.\n+ `filter[name]=<Str>` -- filter wiki pages by name\n+ `filter[date_modified][comparison_operator]=YYYY-MM-DDTH:M:S` -- filter wiki pages based on date modified.\n\nPossible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
    })
    .input(z.object({ node_id: z.string() })),
  getPreprintProviders: oc.route({
    method: 'GET',
    path: '/preprint_providers/',
    tags: ['Preprint Providers'],
    summary: 'List all preprint providers',
    description:
      '\nA paginated list of all preprint providers. The returned preprint providers are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprint providers that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprint_providers/?filter[id]=osf.\n\nPreprint Providers may be filtered by their `id`, `name`,  and `description`',
  }),
  getPreprintProvidersPreprintProviderId: oc
    .route({
      method: 'GET',
      path: '/preprint_providers/{preprint_provider_id}/',
      tags: ['Preprint Providers'],
      summary: 'Retrieve a preprint provider',
      description:
        'Retrieves the details of a preprint provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint provider, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\n#### Acceptable Subjects Structure\nEach preprint provider specifies acceptable subjects.\n`subjects_acceptable` is an array found in `attributes`.\nSubjects consist of general parent subjects (e.g., Engineering), more specific child subjects (e.g., Aerospace Engineering), and even more specific grandchild subjects (e.g., Aerodynamics and Fluid Mechanics). Subjects can only be nested 3 deep.\n\n\n    "subjects_acceptable": [\n        [\n            [\n                # Parent Subject:\n                # Architecture\n                "584240d954be81056ceca9e5",\n\n                # Child Subject:\n                # Architectural Engineering\n                "584240da54be81056cecac87"\n            ],\n            # Include all Architectural Engineering\'s children:\n            true\n        ],\n        [\n            [\n                # Parent Subject:\n                # Engineering\n                "584240da54be81056cecaca9",\n\n                # Child Subject:\n                # Aerospace Engineering\n                "584240db54be81056cecacd6",\n\n                # Grandchild Subject:\n                # Aerodynamics and Fluid Mechanics\n                "584240da54be81056cecaa74"\n            ],\n            # All nestings 3 deep must be false\n            false\n        ]\n    ]\n\nThe above structure would allow Architecture, Architectural Engineering, all of Architectural Engineering\'s children, Engineering, Aerospace Engineering, and Aerodynamics and Fluid Mechanics.',
    })
    .input(z.object({ preprint_provider_id: z.string() })),
  getPreprintProvidersPreprintProviderIdLicenses: oc
    .route({
      method: 'GET',
      path: '/preprint_providers/{preprint_provider_id}/licenses/',
      tags: ['Preprint Providers'],
      summary: 'List all licenses',
      description:
        '\nA paginated list of the licenses allowed by a preprint provider.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ preprint_provider_id: z.string() })),
  getPreprintProvidersPreprintProviderIdPreprints: oc
    .route({
      method: 'GET',
      path: '/preprint_providers/{preprint_provider_id}/preprints/',
      tags: ['Preprint Providers'],
      summary: 'List all preprints',
      description:
        '\nA paginated list of preprints from the specified preprint provider. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary with keys that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprint_providers/osf/preprints/?filter[is_published]=true.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
    })
    .input(z.object({ preprint_provider_id: z.string() })),
  getPreprintProvidersPreprintProviderIdTaxonomies: oc
    .route({
      method: 'GET',
      path: '/preprint_providers/{preprint_provider_id}/taxonomies/',
      tags: ['Preprint Providers'],
      summary: 'List all taxonomies',
      description:
        '\nA paginated list of the taxonomies for a preprint provider. The returned preprint providers taxonomies are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ preprint_provider_id: z.string() })),
  getPreprints: oc.route({
    method: 'GET',
    path: '/preprints/',
    tags: ['Preprints'],
    summary: 'List all preprints',
    description:
      '\nA paginated list of preprints from all preprint providers. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/?filter[provider]=socarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
  }),
  postPreprints: oc
    .route({
      method: 'POST',
      path: '/preprints/',
      tags: ['Preprints'],
      summary: 'Create a preprint',
      description:
        'Creates a new preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z
        .object({
          attributes: z
            .object({
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_published: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              doi: z
                .string()
                .meta({
                  description:
                    'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                  readOnly: false,
                })
                .exactOptional(),
              is_preprint_orphan: z
                .boolean()
                .meta({
                  description:
                    "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                  readOnly: true,
                })
                .exactOptional(),
              license_record: z
                .string()
                .meta({
                  description:
                    'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                  readOnly: false,
                })
                .exactOptional(),
              subjects: z
                .array(z.string())
                .meta({
                  description:
                    'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the preprint entity.', readOnly: false })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The identifier of the preprint entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              doi: z
                .url()
                .meta({
                  description:
                    'The URL representation of the DOI entered by the user for the preprint manuscript.',
                  readOnly: true,
                })
                .exactOptional(),
              html: z
                .url()
                .meta({
                  description:
                    'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                  readOnly: true,
                })
                .exactOptional(),
              preprint_doi: z
                .url()
                .meta({
                  description: 'The URL representation of the OSF assigned DOI for the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the preprint entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              bibliographic_contributors: z
                .string()
                .meta({
                  description:
                    'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                  readOnly: false,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A relationship to the citation of the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description: 'A relationship to the identifiers associated with the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description:
                    'A relationship to the license that has been applied to the preprint.',
                  readOnly: false,
                })
                .exactOptional(),
              node: z
                .string()
                .meta({
                  description:
                    'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                  readOnly: false,
                }),
              primary_file: z
                .string()
                .meta({
                  description:
                    "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                  readOnly: false,
                }),
              provider: z
                .string()
                .meta({
                  description:
                    'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                  readOnly: false,
                }),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the preprint entity.',
              readOnly: false,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the preprint entity (`preprints`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {},
                relationships: {
                  node: { data: { id: '{node_id}', type: 'nodes' } },
                  primary_file: { data: { id: '{primary_file_id}', type: 'primary_files' } },
                  provider: { data: { id: '{preprint_provider_id}', type: 'providers' } },
                },
              },
            },
          ],
        }),
    ),
  getPreprintsPreprintId: oc
    .route({
      method: 'GET',
      path: '/preprints/{preprint_id}/',
      tags: ['Preprints'],
      summary: 'Retrieve a preprint',
      description:
        'Retrieves the details of a preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ preprint_id: z.string() })),
  patchPreprintsPreprintId: oc
    .route({
      method: 'PATCH',
      path: '/preprints/{preprint_id}/',
      tags: ['Preprints'],
      summary: 'Update a preprint',
      description:
        'Updates the specified preprint by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
    })
    .input(z.object({ preprint_id: z.string() })),
  getPreprintsPreprintIdBibliographicContributors: oc
    .route({
      method: 'GET',
      path: '/preprints/{preprint_id}/bibliographic_contributors/',
      tags: ['Preprints'],
      summary: 'List all Bibliographic Contributors',
      description:
        'A paginated list of the Preprint\'s Bibliographic Contributors, sorted by their index.\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
    })
    .input(z.object({ preprint_id: z.string() })),
  getPreprintsPreprintIdCitation: oc
    .route({
      method: 'GET',
      path: '/preprints/{preprint_id}/citation/',
      tags: ['Preprints'],
      summary: 'Retrieve citation details',
      description:
        'The citation details for a preprint, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the preprint citation.',
    })
    .input(z.object({ preprint_id: z.string() })),
  getPreprintsPreprintIdCitationStyleId: oc
    .route({
      method: 'GET',
      path: '/preprints/{preprint_id}/citation/{style_id}/',
      tags: ['Preprints'],
      summary: 'Retrieve a styled citation',
      description:
        'The citation for a preprint in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the preprint citation, in the requested style.',
    })
    .input(z.object({ style_id: z.string(), preprint_id: z.string() })),
  getPreprintsPreprintIdContributors: oc
    .route({
      method: 'GET',
      path: '/preprints/{preprint_id}/contributors/',
      tags: ['Preprints'],
      summary: 'List all Contributors for a Preprint',
      description:
        'A paginated list of the Preprint\'s Contributors, sorted by their index.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of Contributors, the user relationship will not be exposed and the Contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
    })
    .input(z.object({ preprint_id: z.string() })),
  postPreprintsPreprintIdContributors: oc
    .route({
      method: 'POST',
      path: '/preprints/{preprint_id}/contributors/',
      tags: ['Preprints'],
      summary: 'Create a Contributor',
      description:
        'Adds a contributor to a Preprint, effectively creating a relationship between the Preprint and a user.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a Preprint.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\n\nAll attributes describing the relationship between the Preprint and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        preprint_id: z.string(),
        attributes: z
          .object({
            bibliographic: z
              .boolean()
              .meta({
                description:
                  'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                readOnly: false,
              })
              .exactOptional(),
            index: z
              .int()
              .meta({
                description:
                  "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                readOnly: false,
              })
              .exactOptional(),
            permission: z
              .enum(['read', 'write', 'admin'])
              .meta({
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
              })
              .exactOptional(),
            unregistered_contributor: z
              .string()
              .meta({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the contributor entity.', readOnly: false })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
            readOnly: true,
          })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            node: z
              .string()
              .meta({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            user: z
              .string()
              .meta({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
      }),
    ),
  getPreprintsPreprintIdContributorsUserId: oc
    .route({
      method: 'GET',
      path: '/preprints/{preprint_id}/contributors/{user_id}/',
      tags: ['Preprints'],
      summary: 'Retrieve a contributor',
      description:
        'Retrieves the details of a contributor on this Preprint.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ preprint_id: z.string(), user_id: z.string() })),
  getRegistrations: oc.route({
    method: 'GET',
    path: '/registrations/',
    tags: ['Registrations'],
    summary: 'List all registrations',
    description:
      "A paginated list of registrations on the OSF to which the user has access.\n\nThe returned registrations are those which are public or which the user has access to view.\n\nNon-registered nodes cannot be accessed through this endpoint (use the [nodes](#Nodes_nodes_list) endpoints instead).\n\n#### Registrations\nA registration on the OSF creates a frozen, time-stamped version of a project that cannot be edited or deleted. The *original project* can still be edited, while the registered version cannot.\n\nRegistrations can be made public immediately or embargoed for up to 4 years.\n\n#### Withdrawals\nRegistrations cannot be deleted, but they can be withdrawn. Withdrawing a registration removes the content of the registration but leaves behind basic metadata. A withdrawn registration will display a limited subset of information, namely, title, description, date_created, date_registered, date_withdrawn, registration, withdrawn, withdrawal_justification, and registration supplement. All other fields will be displayed as null. Additionally, the only relationship that remains accesible for a withdrawn registration is the contributors. All other relationships will return a **403 Forbidden** response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate registration object and contains the full representation of the registration, meaning additional requests to a registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/?filter[title]=open.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.",
  }),
  getRegistrationsRegistrationId: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/',
      tags: ['Registrations'],
      summary: 'Retrieve a registration',
      description:
        'Retrieve the details of a given registration.\n#### Permissions\nOnly project contributors may retrieve the details of a registration that is embargoed, or has not yet been made public. Attempting to retrieve a private registration for which you are not a contributor will result in a **403 Forbidden** response.\n\nAuthentication is not required to view the details of a public registration, as public registrations give read-only access to everyone.\n#### Registrations\nA registration on the OSF creates a frozen, time-stamped version of a project that cannot be edited or deleted. The *original project* can still be edited, while the registered version cannot.\n\nRegistrations can be made public immediately or embargoed for up to 4 years.\n\n#### Withdrawals\nRegistrations cannot be deleted, but they can be withdrawn. Withdrawing a registration removes the content of the registration but leaves behind basic metadata. A withdrawn registration will display a limited subset of information, namely, title, description, date_created, date_registered, date_withdrawn, registration, withdrawn, withdrawal_justification, and registration supplement. All other fields will be displayed as null. Additionally, the only relationship that remains accesible for a withdrawn registration is the contributors. All other relationships will return a **403 Forbidden** response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ registration_id: z.string() })),
  patchRegistrationsRegistrationId: oc
    .route({
      method: 'PATCH',
      path: '/registrations/{registration_id}/',
      tags: ['Registrations'],
      summary: 'Update a registration',
      description:
        "Updates a registration's privacy from **private** to **public**.\n\nRegistrations can be updated with either a **PUT** or **PATCH** request. The `public` field is the only field that can be modified on a registration\n\nRegistrations can only be turned from private to public, not vice versa.\n#### Permissions\nOnly project administrators may update a registration.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(
      z.object({
        registration_id: z.string(),
        attributes: z
          .object({
            category: z
              .enum([
                'analysis',
                'communication',
                'data',
                'hypothesis',
                'instrumentation',
                'methods and measures',
                'procedure',
                'project',
                'software',
                'other',
              ])
              .meta({ description: 'The category of the registered node.', readOnly: true })
              .exactOptional(),
            collection: z
              .boolean()
              .meta({
                description:
                  'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_can_comment: z
              .boolean()
              .meta({
                description:
                  'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_permissions: z
              .array(z.string())
              .meta({
                description:
                  'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              })
              .exactOptional(),
            date_created: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_modified: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_registered: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which this registration was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_withdrawn: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the registered node.', readOnly: true })
              .exactOptional(),
            embargo_end_date: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            fork: z
              .boolean()
              .meta({
                description: 'Whether or not this registration represents a fork of another node.',
                readOnly: true,
              })
              .exactOptional(),
            node_license: z
              .string()
              .meta({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                readOnly: true,
              })
              .exactOptional(),
            pending_embargo_approval: z
              .boolean()
              .meta({
                description:
                  'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                readOnly: true,
              })
              .exactOptional(),
            pending_registration_approval: z
              .boolean()
              .meta({
                description:
                  'Whether or not the registration is pending approval from project administrators.',
                readOnly: true,
              })
              .exactOptional(),
            pending_withdrawal: z
              .boolean()
              .meta({
                description:
                  'Whether or not the registration is pending approval for withdrawal from project administrators.',
                readOnly: true,
              })
              .exactOptional(),
            preprint: z
              .boolean()
              .meta({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description: 'Whether or not the registration is publicly visible.',
                readOnly: false,
              })
              .exactOptional(),
            registered_meta: z
              .string()
              .meta({
                description: 'A dictionary with supplemental registration questions and responses.',
                readOnly: true,
              })
              .exactOptional(),
            registration: z
              .boolean()
              .meta({
                description:
                  'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            registration_supplement: z
              .string()
              .meta({
                description: 'The title of the registration schema this registration conforms to.',
                readOnly: true,
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description: 'A list of strings that describe the registered node.',
                readOnly: true,
              })
              .exactOptional(),
            template_from: z
              .string()
              .meta({
                description:
                  'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                readOnly: true,
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The title of the registered node.', readOnly: true })
              .exactOptional(),
            withdrawal_justification: z
              .string()
              .meta({
                description:
                  'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                readOnly: true,
              })
              .exactOptional(),
            withdrawn: z
              .boolean()
              .meta({
                description: 'Whether or not this registration has been withdrawn.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the registration entity.', readOnly: true }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the registration.', readOnly: true }),
        links: z
          .object({
            html: z
              .url()
              .meta({
                description: "A link to the registration's page on the OSF.",
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'A link to the canonical API endpoint of this registration.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the registrations entity.',
            readOnly: true,
          }),
        relationships: z
          .object({
            affiliated_institutions: z
              .string()
              .meta({
                description:
                  'A link to the list of institutions this registration is affiliated with.',
                readOnly: true,
              })
              .exactOptional(),
            children: z
              .string()
              .meta({
                description: "A link to the list of the registered node's children (components).",
                readOnly: true,
              })
              .exactOptional(),
            citation: z
              .string()
              .meta({
                description: 'A link to the citation details of this registration.',
                readOnly: true,
              })
              .exactOptional(),
            comments: z
              .string()
              .meta({
                description: 'A link to the list of comments on this registration.',
                readOnly: true,
              })
              .exactOptional(),
            contributors: z
              .string()
              .meta({
                description: 'A link to the list of contributors on this registration.',
                readOnly: true,
              })
              .exactOptional(),
            files: z
              .string()
              .meta({
                description:
                  'A link to the list of storage providers that have been enabled on this registration.',
                readOnly: true,
              })
              .exactOptional(),
            forks: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are forks of this registration.',
                readOnly: true,
              })
              .exactOptional(),
            identifiers: z
              .string()
              .meta({
                description:
                  'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                readOnly: true,
              })
              .exactOptional(),
            linked_nodes: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are linked to this registration.',
                readOnly: true,
              })
              .exactOptional(),
            logs: z
              .string()
              .meta({
                description: 'A link to the list of log actions pertaining to this registration.',
                readOnly: true,
              })
              .exactOptional(),
            node_links: z
              .string()
              .meta({
                description:
                  'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              })
              .exactOptional(),
            parent: z
              .string()
              .meta({
                description:
                  'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                readOnly: true,
              })
              .exactOptional(),
            registered_by: z
              .string()
              .meta({
                description: 'A link to the user that initiated this registration.',
                readOnly: true,
              })
              .exactOptional(),
            registered_from: z
              .string()
              .meta({
                description: 'A link to the node that this registration was registered from.',
                readOnly: true,
              })
              .exactOptional(),
            registration_schema: z
              .string()
              .meta({
                description: 'A link to the metaschema that this registration conforms to.',
                readOnly: true,
              })
              .exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                readOnly: true,
              })
              .exactOptional(),
            view_only_links: z
              .string()
              .meta({
                description:
                  'A link to the list of view only links that have been created for this registration.',
                readOnly: true,
              })
              .exactOptional(),
            wikis: z
              .string()
              .meta({
                description: 'A link to the list of wiki pages for this registration.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the registration entity (`registrations`).',
            readOnly: true,
          }),
      }),
    ),
  getRegistrationsRegistrationIdChildren: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/children/',
      tags: ['Registrations'],
      summary: 'List all child registrations',
      description:
        '\nA paginated list of children of a registration.\n\nThe list consists of the next level child registrations for the given registration. The returned registrations are sorted by their `date_modified`, with the most recently updated child registrations appearing first.\n\nThe list will include child registrations that are public, as well as child registrations that are private, if the authenticated user has permission to view them.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 child registrations. If the given registration has zero child registrations, the `data` key will contain an empty array. Each resource in the array is a separate registration object and contains the full representation of the child registration.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/children/?filter[title]=reproducibility.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public is a boolean field, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.',
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdCitations: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/citations/',
      tags: ['Registrations'],
      summary: 'List all citation styles',
      description:
        "\nA paginated list of the registration's alternative citation styles\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 citation styles. Each resource in the array is a separate citation styles object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/citations/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.",
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdCitationsCitationId: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/citations/{citation_id}/',
      tags: ['Registrations'],
      summary: 'Retrieve a citation',
      description:
        'Retrieves the citation style details for a registration, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the citation style.',
    })
    .input(z.object({ registration_id: z.string(), citation_id: z.string() })),
  getRegistrationsRegistrationIdComments: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/comments/',
      tags: ['Registrations'],
      summary: 'List all comments',
      description:
        "\nA paginated list of the registration's comments.\n\nThe returned comments are sorted by their creation date, with the most recent comments appearing first.\n#### Permissions\nComments of public registrations are given read-only access to everyone.\n\nIf the comment-level is `private`, only registration contributors have permission to comment.\n\nIf the comment-level is `public`, any logged-in OSF user can comment.\n\nComments of private registrations are only visible to contributors and administrators on the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include comments that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wuerf/comments/?filter[target]=wuerf\n\nComments may be filtered by their `deleted`, `target`, `date_created`, `date_modified`.\n\nMost fields are string fields and will be filtered using simple substring matching. Deleted is a boolean field, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting `true` or `false` in the query will cause the match to fail.",
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdContributors: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/contributors/',
      tags: ['Registrations'],
      summary: 'List all contributors',
      description:
        'A paginated list of all contributors on this registration.\nThe returned contributors are sorted by their index.\n\nContributors are users who can make changes to the registration or, in the case of private registration, have read access to the registration.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed in the contributors list on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 contributors. Each resource in the array contains the full representation of the contributor. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wu3a4/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdContributorsUserId: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/contributors/{user_id}/',
      tags: ['Registrations'],
      summary: 'Retrieve a contributor',
      description:
        'Retrieves the details of a contributor on this registration.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ registration_id: z.string(), user_id: z.string() })),
  getRegistrationsRegistrationIdFiles: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/files/',
      tags: ['Registrations'],
      summary: 'List all storage providers',
      description:
        'A paginated list of storage providers enabled on the registration\n\nUsers of the OSF may access their data on a [number of cloud-storage services](https://api.osf.io/v2/#storage-providers) that have integrations with the OSF. We call these **providers**. By default, every node has access to the OSF-provided storage but may use as many of the supported providers as desired.\n\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 files. Each resource in the array is a separate file object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nNote: In the OSF filesystem model, providers are treated as folders, but with special properties that distinguish them from regular folders. Every provider folder is considered a root folder, and may not be deleted through the regular file API.',
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdFilesProvider: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/files/{provider}/',
      tags: ['Registrations'],
      summary: 'List all files',
      description:
        "List of all the registration's files/folders for a given storage provider.\n\n#### Returns\n\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object and contains the full representation of the file.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\n\nYou can optionally request that the response only include files that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/files/osfstorage/?filter[kind]=file\n\nFiles may be filtered by `id`, `name`, `node`, `kind`, `path`, `provider`, `size`, and `last_touched`.",
    })
    .input(z.object({ registration_id: z.string(), provider: z.string() })),
  getRegistrationsRegistrationIdFilesProviderPath: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/files/{provider}/{path}/',
      tags: ['Registrations'],
      summary: 'Retrieve a file',
      description:
        'Retrieves the details of a registration file for the given storage provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested registration file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ registration_id: z.string(), provider: z.string(), path: z.string() })),
  getRegistrationsRegistrationIdForks: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/forks/',
      tags: ['Registrations'],
      summary: 'List all forks',
      description:
        "\nA paginated list of the registration’s forks\n\nThe returned forks are sorted by their `forked_date`, with the most recent forks appearing first.\n\nForking a registration creates a copy of an existing registration and all of its contents.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 forks. If the current registration has no fork, the `data` key will contain an empty array. Each resource in the array is a separate registration object and contains the full representation of the registration's fork.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
    })
    .input(z.object({ registration_id: z.string() })),
  postRegistrationsRegistrationIdForks: oc
    .route({
      method: 'POST',
      path: '/registrations/{registration_id}/forks/',
      tags: ['Registrations'],
      summary: 'Create a fork',
      description:
        "Creates a fork of the given registration.\n\nForking a project creates a copy of an existing registration and all of its contents. The fork always points back to the original registration, forming a network of registrations.\n\nYou might use a fork to copy another's work to build on and extend. For example, a professor may create an OSF project of materials for individual student use. Each student forks the project to have his or her own copy of the materials to start his/her own work.\n\nWhen creating a fork, your fork will only contain public components of the current registration and components for which you are a contributor. Private components that you do not have access to will not be forked.\n#### Required\nThere are no required attributes when creating a fork, as all of the forked registration's attributes will be copied from the current registration.\n\nThe `title` field is optional, with the default title being \"Fork of \" prepended to the current registration's title.\n#### Returns\nReturns a JSON object with a `data` key containing the complete representation of the forked registration, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      successStatus: 201,
    })
    .input(
      z.object({
        registration_id: z.string(),
        attributes: z
          .object({
            category: z
              .enum([
                'analysis',
                'communication',
                'data',
                'hypothesis',
                'instrumentation',
                'methods and measures',
                'procedure',
                'project',
                'software',
                'other',
              ])
              .meta({ description: 'The category of the registered node.', readOnly: true })
              .exactOptional(),
            collection: z
              .boolean()
              .meta({
                description:
                  'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_can_comment: z
              .boolean()
              .meta({
                description:
                  'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                readOnly: true,
              })
              .exactOptional(),
            current_user_permissions: z
              .array(z.string())
              .meta({
                description:
                  'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              })
              .exactOptional(),
            date_created: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_modified: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_registered: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which this registration was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            date_withdrawn: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the registered node.', readOnly: true })
              .exactOptional(),
            embargo_end_date: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                readOnly: true,
              })
              .exactOptional(),
            fork: z
              .boolean()
              .meta({
                description: 'Whether or not this registration represents a fork of another node.',
                readOnly: true,
              })
              .exactOptional(),
            node_license: z
              .string()
              .meta({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                readOnly: true,
              })
              .exactOptional(),
            pending_embargo_approval: z
              .boolean()
              .meta({
                description:
                  'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                readOnly: true,
              })
              .exactOptional(),
            pending_registration_approval: z
              .boolean()
              .meta({
                description:
                  'Whether or not the registration is pending approval from project administrators.',
                readOnly: true,
              })
              .exactOptional(),
            pending_withdrawal: z
              .boolean()
              .meta({
                description:
                  'Whether or not the registration is pending approval for withdrawal from project administrators.',
                readOnly: true,
              })
              .exactOptional(),
            preprint: z
              .boolean()
              .meta({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description: 'Whether or not the registration is publicly visible.',
                readOnly: false,
              })
              .exactOptional(),
            registered_meta: z
              .string()
              .meta({
                description: 'A dictionary with supplemental registration questions and responses.',
                readOnly: true,
              })
              .exactOptional(),
            registration: z
              .boolean()
              .meta({
                description:
                  'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                readOnly: true,
              })
              .exactOptional(),
            registration_supplement: z
              .string()
              .meta({
                description: 'The title of the registration schema this registration conforms to.',
                readOnly: true,
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description: 'A list of strings that describe the registered node.',
                readOnly: true,
              })
              .exactOptional(),
            template_from: z
              .string()
              .meta({
                description:
                  'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                readOnly: true,
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The title of the registered node.', readOnly: true })
              .exactOptional(),
            withdrawal_justification: z
              .string()
              .meta({
                description:
                  'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                readOnly: true,
              })
              .exactOptional(),
            withdrawn: z
              .boolean()
              .meta({
                description: 'Whether or not this registration has been withdrawn.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the registration entity.', readOnly: true }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the registration.', readOnly: true }),
        links: z
          .object({
            html: z
              .url()
              .meta({
                description: "A link to the registration's page on the OSF.",
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'A link to the canonical API endpoint of this registration.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the registrations entity.',
            readOnly: true,
          }),
        relationships: z
          .object({
            affiliated_institutions: z
              .string()
              .meta({
                description:
                  'A link to the list of institutions this registration is affiliated with.',
                readOnly: true,
              })
              .exactOptional(),
            children: z
              .string()
              .meta({
                description: "A link to the list of the registered node's children (components).",
                readOnly: true,
              })
              .exactOptional(),
            citation: z
              .string()
              .meta({
                description: 'A link to the citation details of this registration.',
                readOnly: true,
              })
              .exactOptional(),
            comments: z
              .string()
              .meta({
                description: 'A link to the list of comments on this registration.',
                readOnly: true,
              })
              .exactOptional(),
            contributors: z
              .string()
              .meta({
                description: 'A link to the list of contributors on this registration.',
                readOnly: true,
              })
              .exactOptional(),
            files: z
              .string()
              .meta({
                description:
                  'A link to the list of storage providers that have been enabled on this registration.',
                readOnly: true,
              })
              .exactOptional(),
            forks: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are forks of this registration.',
                readOnly: true,
              })
              .exactOptional(),
            identifiers: z
              .string()
              .meta({
                description:
                  'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                readOnly: true,
              })
              .exactOptional(),
            linked_nodes: z
              .string()
              .meta({
                description: 'A link to the list of nodes that are linked to this registration.',
                readOnly: true,
              })
              .exactOptional(),
            logs: z
              .string()
              .meta({
                description: 'A link to the list of log actions pertaining to this registration.',
                readOnly: true,
              })
              .exactOptional(),
            node_links: z
              .string()
              .meta({
                description:
                  'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              })
              .exactOptional(),
            parent: z
              .string()
              .meta({
                description:
                  'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                readOnly: true,
              })
              .exactOptional(),
            registered_by: z
              .string()
              .meta({
                description: 'A link to the user that initiated this registration.',
                readOnly: true,
              })
              .exactOptional(),
            registered_from: z
              .string()
              .meta({
                description: 'A link to the node that this registration was registered from.',
                readOnly: true,
              })
              .exactOptional(),
            registration_schema: z
              .string()
              .meta({
                description: 'A link to the metaschema that this registration conforms to.',
                readOnly: true,
              })
              .exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                readOnly: true,
              })
              .exactOptional(),
            view_only_links: z
              .string()
              .meta({
                description:
                  'A link to the list of view only links that have been created for this registration.',
                readOnly: true,
              })
              .exactOptional(),
            wikis: z
              .string()
              .meta({
                description: 'A link to the list of wiki pages for this registration.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the registration entity (`registrations`).',
            readOnly: true,
          }),
      }),
    ),
  getRegistrationsRegistrationIdIdentifiers: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/identifiers/',
      tags: ['Registrations'],
      summary: 'List all identifiers',
      description:
        "A paginated list of the registration's identifiers.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of identifiers. Each resource in the array is a separate identifier object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/identifiers/?filter[category]=ark\n\nIdentifiers may be filtered by their `category` e.g `ark` or `doi`.",
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdInstitutions: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/institutions/',
      tags: ['Registrations'],
      summary: 'List all institutions',
      description:
        'A paginated list of institutions affiliated with the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 affiliated institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdLinkedNodes: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/linked_nodes/',
      tags: ['Registrations'],
      summary: 'List all linked nodes',
      description:
        'List of all nodes linked to the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/linked_nodes/?filter[title]=reproducibility/?filter[title]=reproducibility.\n\nNodes may be filtered by their `title`, `category`, `description`, `public`, `registration`, or `tags`. `title`, `description`, and `category` are string fields and will be filteres using simple substring matching. `public`, `registration` are boolean and can be filtered using truthy values, such as `true`, `false`, `0`, `1`. `tags` is an array of simple strings.',
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdLogs: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/logs/',
      tags: ['Registrations'],
      summary: 'List all logs',
      description:
        "A paginated list of the registration's logs.\n\nThe returned logs are sorted by their `date`, with the most recents logs appearing first.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 logs. Each resource in the array is a separate logs object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include logs that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/logs/?filter[action]=made_private.\n\nLogs may be filtered by their `action`, and `date`.",
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdViewOnlyLinks: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/view_only_links/',
      tags: ['Registrations'],
      summary: 'List all view only links',
      description:
        "A paginated list of view only links created for this registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 view only links. Each resource in the array is a view only link object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Permissions\n\nView only links on a registration, public or private, are readable and writeable only by users that are administrators on the registration.\n\n#### Filtering\n\nYou can optionally request that the response only include view only links that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wu3a4/view_only_links/?filter[anonymous]=true.\n\nView Only Links may be filtered based on their `name`, `anonymous` and `date_created` fields. Possible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
    })
    .input(z.object({ registration_id: z.string() })),
  getRegistrationsRegistrationIdViewOnlyLinksLinkId: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/view_only_links/{link_id}/',
      tags: ['Registrations'],
      summary: 'Retrieve a view only link',
      description:
        'Retrieves the details of a view only link created from this registration.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Permissions\n\nView only links on a registration, public or private, are readable and writeable only by users that are administrators on the registration.',
    })
    .input(z.object({ registration_id: z.string(), link_id: z.string() })),
  getRegistrationsRegistrationIdWikis: oc
    .route({
      method: 'GET',
      path: '/registrations/{registration_id}/wikis/',
      tags: ['Registrations'],
      summary: 'List all wikis',
      description:
        "A paginated list of the registration's wiki pages\n#### Returns\nA list of all registration's current wiki page versions ordered by their date_modified. Each resource contains the full representation of the wiki, meaning additional requests to an individual wiki's detail view are not necessary.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nWiki pages can be filtered based on their `name` and `date_modified` fields.\n+ `filter[name]=<Str>` -- filter wiki pages by name\n+ `filter[date_modified][comparison_operator]=YYYY-MM-DDTH:M:S` -- filter wiki pages based on date modified.\n\nPossible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
    })
    .input(z.object({ registration_id: z.string() })),
  getSchemaResponses: oc.route({
    method: 'GET',
    path: '/schema_responses/',
    tags: ['Schema Responses'],
    summary: 'List all Schema Responses',
    description:
      'This retrieves a paginated list of all active Schema Responses that are public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys. The `data` key contains an array of 10 Schema Responses. Each resource in the array is a separate Registration Schemas object. The `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  }),
  postSchemaResponses: oc
    .route({
      method: 'POST',
      path: '/schema_responses/',
      tags: ['Schema Responses'],
      summary: 'Create a new Schema Response',
      description:
        'This endpoint creates a new Schema Response with an `in_progress` state. A new response can only be created if the current schema response is in an `approved` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          attributes: z
            .object({
              date_created: z
                .int()
                .meta({ description: 'The date the Schema Response was created', readOnly: false })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                })
                .exactOptional(),
              date_submitted: z
                .int()
                .meta({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                })
                .exactOptional(),
              is_original_response: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                })
                .exactOptional(),
              is_pending_current_user_approval: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                })
                .exactOptional(),
              reviews_state: z
                .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                .meta({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_justification: z
                .string()
                .meta({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                })
                .exactOptional(),
              updated_response_keys: z
                .array(z.any())
                .meta({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            })
            .exactOptional(),
          relationships: z
            .object({
              actions: z
                .url()
                .meta({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              initiated_by: z
                .url()
                .meta({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .url()
                .meta({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_schema: z
                .url()
                .meta({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  revision_justification: 'I made a mistake.',
                  revision_responses: { Q1: 'updated response' },
                },
                type: 'schema-responses',
              },
            },
          ],
        }),
    ),
  getSchemaResponsesSchemaResponseId: oc
    .route({
      method: 'GET',
      path: '/schema_responses/{schema_response_id}',
      tags: ['Schema Responses'],
      summary: 'Retrieve a Schema Response',
      description:
        "This retrieves a single Schema response using it's id.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ schema_response_id: z.string() })),
  deleteSchemaResponsesSchemaResponseId: oc
    .route({
      method: 'DELETE',
      path: '/schema_responses/{schema_response_id}',
      tags: ['Schema Responses'],
      summary: 'Delete a Incomplete Schema Response',
      description:
        'This endpoint deletes a new Schema Response. Schema Responses can only be deleted in the `in_progress` state. Once a Schema Response is transitioned to an `approved` it is immutable and another Schema Response must be created to update the Schema Response for that registration.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 204,
    })
    .input(z.object({ schema_response_id: z.string() })),
  patchSchemaResponsesSchemaResponseId: oc
    .route({
      method: 'PATCH',
      path: '/schema_responses/{schema_response_id}',
      tags: ['Schema Responses'],
      summary: "Update a Registration's Schema Response",
      description:
        'Patching to this endpoint allows one to directly edit the revision responses on the Schema Response of a Registration if that Schema Response is in an `in_progress` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
    })
    .input(
      z.object({
        schema_response_id: z.string(),
        attributes: z
          .object({
            date_created: z
              .int()
              .meta({ description: 'The date the Schema Response was created', readOnly: false })
              .exactOptional(),
            date_modified: z
              .int()
              .meta({
                description: 'The date the Schema Response was most recently changed.',
                readOnly: false,
              })
              .exactOptional(),
            date_submitted: z
              .int()
              .meta({
                description: 'The date the Schema Response was submitted for approval.',
                readOnly: false,
              })
              .exactOptional(),
            is_original_response: z
              .boolean()
              .meta({
                description:
                  'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                readOnly: false,
              })
              .exactOptional(),
            is_pending_current_user_approval: z
              .boolean()
              .meta({
                description:
                  'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                readOnly: false,
              })
              .exactOptional(),
            reviews_state: z
              .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
              .meta({
                description:
                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                readOnly: false,
              })
              .exactOptional(),
            revision_justification: z
              .string()
              .meta({
                description:
                  'A user provided string representing the reason a new Schema Response was needed.',
                readOnly: false,
              })
              .exactOptional(),
            revision_responses: z
              .object({})
              .meta({
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              })
              .exactOptional(),
            updated_response_keys: z
              .array(z.any())
              .meta({
                description:
                  'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the detail page for a Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the Schema Response entity.',
            readOnly: false,
          })
          .exactOptional(),
        relationships: z
          .object({
            actions: z
              .url()
              .meta({
                description:
                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            initiated_by: z
              .url()
              .meta({
                description:
                  'A link to the User who initiated the creation of the Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            registration: z
              .url()
              .meta({
                description: 'A link to the Registration for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            registration_schema: z
              .url()
              .meta({
                description: 'A link to the Registration Schema for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Links to other entities or entity collections that have a relationship to the file entity.',
            readOnly: false,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
      }),
    ),
  getSchemaResponsesSchemaResponseIdActions: oc
    .route({
      method: 'GET',
      path: '/schema_responses/{schema_response_id}/actions/',
      tags: ['Schema Response Actions'],
      summary: 'Retrieve a list of Schema Response Actions for a Schema Response',
      description:
        'This retrieves a paginated list of all Schema Response Actions created for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ schema_response_id: z.string() })),
  postSchemaResponsesSchemaResponseIdActions: oc
    .route({
      method: 'POST',
      path: '/schema_responses/{schema_response_id}/actions/',
      tags: ['Schema Response Actions'],
      summary: 'Create a new Schema Response Action',
      description:
        'This creates a new Schema Response Action in order to trigger a state transition for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      successStatus: 201,
    })
    .input(z.object({ schema_response_id: z.string() })),
  getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId: oc
    .route({
      method: 'GET',
      path: '/schema_responses/{schema_response_id}/actions/{schema_response_action_id}',
      tags: ['Schema Response Actions'],
      summary: 'A Schema Response Action from a Schema Response',
      description:
        "Retrieves a Schema Response Action by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ schema_response_id: z.string(), schema_response_action_id: z.string() })),
  getSchemaResponsesSchemaResponseIdSchemaBlocks: oc
    .route({
      method: 'GET',
      path: '/schema_responses/{schema_response_id}/schema_blocks/',
      tags: ['Registration Schema Blocks'],
      summary: 'Retrieve a list of Registration Schema Blocks for a Schema Response',
      description:
        'This returns a list of all the Registration Schema Blocks are contained in Registration Schema.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ schema_response_id: z.string() })),
  getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId: oc
    .route({
      method: 'GET',
      path: '/schema_responses/{schema_response_id}/schema_blocks/{schema_response_block_id}',
      tags: ['Registration Schema Blocks'],
      summary: 'Retrieve a Registration Schema Block',
      description:
        "This returns a Registration Schema Block by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ schema_response_id: z.string(), schema_response_block_id: z.string() })),
  getSchemasRegistrations: oc.route({
    method: 'GET',
    path: '/schemas/registrations/',
    tags: ['Registration Schemas'],
    summary: 'Retrieve a list of Registration Schemas',
    description:
      'Retrieve a paginated list of all active Registration Schemas. Registration Schemas describe the supplemental questions that accompany a registration. Registration Schemas are read-only for API users.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of 10 Registration Schemas. Each resource in the array is a separate Registration Schemas object.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  }),
  getSchemasRegistrationsRegistrationSchemaId: oc
    .route({
      method: 'GET',
      path: '/schemas/registrations/{registration_schema_id}',
      tags: ['Registration Schemas'],
      summary: 'Retrieve a Registration Schema',
      description:
        'Retrieves the details of a given Registration Schema. Registration Schemas defines the desired supplemental information that should accompany be included in a Registration. Registration Schemas are Read-only to API users.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ registration_schema_id: z.string() })),
  getTaxonomies: oc.route({
    method: 'GET',
    path: '/taxonomies/',
    tags: ['Taxonomies'],
    summary: 'List all taxonomies',
    description:
      "\nA paginated list of all [bepress disciplines taxonomies](https://www.bepress.com/wp-content/uploads/2016/12/Digital-Commons-Disciplines-taxonomy-2017-01.pdf).\nNote: this API endpoint is under active development, and is subject to change in the future.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 taxonomies. Each resource in the array is a separate taxonomy object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include taxonomies that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/taxonomies/?filter['id']='{taxonomy_id}'.\n\nTaxonomies may be filtered by their `id`, `parents`, and `text`.",
  }),
  getTaxonomiesTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/{taxonomy_id}/',
      tags: ['Taxonomies'],
      summary: 'Retrieve a taxonomy',
      description:
        'Retrieves the details of a taxonomy.\n#### Returns\n\nReturns a JSON object with a `data` key containing the representation of the requested taxonomy, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ taxonomy_id: z.string() })),
  getUsers: oc.route({
    method: 'GET',
    path: '/users/',
    tags: ['Users'],
    summary: 'List all users',
    description:
      "\nA paginated list of all users registered on the OSF. The returned users are sorted by their `date_registered`, with the most recently registered users appearing first.\n\nThe subroute `/users/me/` is a special endpoint that always points to the currently logged-in user.\n#### Versioning\nAs of version `2.3`, merged users will not be returned from this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 users. Each resource in the array is a separate users object and contains the full representation of the user, meaning additional requests to a user's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/?filter[family_name]=Nosek.\n\nUsers may be filtered by their `id`, `full_name`, `given_name`, `middle_name`, or `family_name`.",
  }),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description:
        "Retrieves the details of a given users.\n\nThe returned information includes the user's bibliographic information and the date the user was registered.\n\nAdditionally, relationships to the list of institutions with which the user is affiliated, and to the list of nodes which the user contributes to (that the requesting user has permission to see) are returned.\n\nIf `me` is given as the `user_id` in the request path, the record of the currently logged-in user will be returned.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested user, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ user_id: z.string() })),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/',
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Updates a user by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nUsers can be updated with either a **PUT** or **PATCH** request. The `full_name` field is mandatory in a **PUT** request, and optional in a **PATCH**.\n\n**Note**: if you make a PUT/PATCH request to the `/users/me/` endpoint, you must still provide your full user ID in the ID field of the request. We do not support using the `me` alias in request bodies at this time.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(
      z.object({
        user_id: z.string(),
        attributes: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Whether or not the user is an active user.', readOnly: true }),
            date_registered: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The time at which the user registered their account, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            family_name: z
              .string()
              .meta({
                description: 'The family name of the user, used for bibliographic citations.',
                readOnly: false,
              })
              .exactOptional(),
            full_name: z
              .string()
              .meta({
                description: 'The full name of the user, used for display on the OSF.',
                readOnly: false,
              }),
            given_name: z
              .string()
              .meta({
                description: 'The given name of the user, used for bibliographic citations.',
                readOnly: false,
              })
              .exactOptional(),
            locale: z
              .string()
              .meta({ description: "The user's locale, e.g. 'en_US'.", readOnly: false })
              .exactOptional(),
            middle_names: z
              .string()
              .meta({
                description: 'The middle names of the user, used for bibliographic citations.',
                readOnly: false,
              })
              .exactOptional(),
            suffix: z
              .string()
              .meta({
                description: 'The suffix of the user, used for bibliographic citations.',
                readOnly: false,
              })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: "The user's timezone, e.g. 'Etc/UTC'.", readOnly: false })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the user entity.', readOnly: false }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the user entity.', readOnly: true }),
        links: z
          .object({
            html: z
              .url()
              .meta({
                description: "A link to the user's profile page on the OSF.",
                readOnly: true,
              })
              .exactOptional(),
            profile_image: z
              .url()
              .meta({ description: "A link to the user's profile image.", readOnly: true })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the user entity.',
            readOnly: true,
          }),
        relationships: z
          .object({
            institutions: z
              .string()
              .meta({
                description: 'A link to the list of institutions the user is affiliated with.',
                readOnly: true,
              })
              .exactOptional(),
            nodes: z
              .string()
              .meta({
                description: 'A link to the list of nodes the user is a contributor to.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the user entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the user entity (`users`).',
            readOnly: true,
          }),
      }),
    ),
  getUsersUserIdAddons: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/addons/',
      tags: ['Users'],
      summary: 'List all user addons',
      description:
        '\nA paginated list of authorized user addons\n\n#### Permissions\n\nUser addons are visible only to the user that authorized the addon.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 addons. Each resource in the array is a separate addon object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nAttempting to request the accounts for an addon that is not enabled will result in a **404 Not Found** response.',
    })
    .input(z.object({ user_id: z.string() })),
  getUsersUserIdAddonsProvider: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/addons/{provider}/',
      tags: ['Users'],
      summary: 'Retrieve a user addon',
      description:
        'Retrieves the details of an authorized user addon\n\n#### Permissions\n\nUser addons are visible only to the user that authorized the addon.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested user addon, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nAttempting to request the accounts for an addon that is not enabled will result in a **404 Not Found** response.',
    })
    .input(z.object({ user_id: z.string(), provider: z.string() })),
  getUsersUserIdAddonsProviderAccounts: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/addons/{provider}/accounts/',
      tags: ['Users'],
      summary: 'List all addon accounts',
      description:
        '\nA paginated list of addon accounts authorized by this user.\n\n#### Permissions\n\nAddon accounts are visible only to the user that authorized the account.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of at most 10 addon account objects. Each resource in the array is a separate  addon account object and contains the full representation of the addon account.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    })
    .input(z.object({ user_id: z.string(), provider: z.string() })),
  getUsersUserIdAddonsProviderAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/addons/{provider}/accounts/{account_id}/',
      tags: ['Users'],
      summary: 'Retrieve an addon account',
      description:
        'Retrieves the details of an addon account\n\n#### Permissions\n\nAddon accounts are visible only to the user that authorized the account.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested addon account, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ user_id: z.string(), provider: z.string(), account_id: z.string() })),
  getUsersUserIdInstitutions: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/institutions/',
      tags: ['Users'],
      summary: 'List all institutions',
      description:
        "A paginated list of institutions that the user is affiliated with.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 institutions. Each resource in the array is a complete institution object and contains the full representation of the institution, meaning additional requests to a institution's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
    })
    .input(z.object({ user_id: z.string() })),
  getUsersUserIdNodes: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/nodes/',
      tags: ['Users'],
      summary: 'List all nodes',
      description:
        "A paginated list of nodes that the user is a contributor to. The returned nodes are sorted by their `date_modified`, with the most recently updated nodes appearing first.\n\nIf the user ID in the path is the same as the logged-in user, all nodes will be returned. Otherwise, only the user's public nodes will be returned.\n\nUser registrations are not available at this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/nodes/?filter[title]=open.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.",
    })
    .input(z.object({ user_id: z.string() })),
  getUsersUserIdPreprints: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/preprints/',
      tags: ['Users'],
      summary: 'List all preprints',
      description:
        "A paginated list of preprints that the user contributes to. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a complete preprint object and contains the full representation of the preprint, meaning additional requests to a preprint's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/preprints/?filter[provider]=psyarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.",
    })
    .input(z.object({ user_id: z.string() })),
  getUsersUserIdRegistrations: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/registrations/',
      tags: ['Users'],
      summary: 'List all registrations',
      description:
        "A paginated list of registrations that the user is a contributor to. The returned registrations are sorted by their `date_modified`, with the most recently updated registrations appearing first.\n\nIf the user ID in the path is the same as the logged-in user, all registrations will be returned. Otherwise, only the user's public registrations will be returned.\n\nUser nodes are not available at this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate registration object and contains the full representation of the registration, meaning additional requests to a registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/registrations/?filter[title]=replication.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.",
    })
    .input(z.object({ user_id: z.string() })),
  getViewOnlyLinksLinkId: oc
    .route({
      method: 'GET',
      path: '/view_only_links/{link_id}/',
      tags: ['View Only Links'],
      summary: 'Retrieve a view only link',
      description:
        'Retrieves details about a specific view only link.\n#### Permissions\nOnly project administrators may retrieve the details of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ link_id: z.string() })),
  getViewOnlyLinksLinkIdNodes: oc
    .route({
      method: 'GET',
      path: '/view_only_links/{link_id}/nodes/',
      tags: ['View Only Links'],
      summary: 'List all nodes',
      description:
        "\nThe list of nodes which this view only link gives read-only access to.\n#### Permissions\nOnly project administrators may retrieve the nodes of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    })
    .input(z.object({ link_id: z.string() })),
  getWikisWikiId: oc
    .route({
      method: 'GET',
      path: '/wikis/{wiki_id}/',
      tags: ['Wikis'],
      summary: 'Retrieve a Wiki',
      description:
        'Retrieves the details about a specific wiki.\nA wiki is a collection of markdown text pages that can be used to describe the project or dataset of contained in the attached node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested wiki, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    })
    .input(z.object({ wiki_id: z.string() })),
  getWikisWikiIdContent: oc
    .route({
      method: 'GET',
      path: '/wikis/{wiki_id}/content/',
      tags: ['Wikis'],
      summary: 'Retrieve the Content of a Wiki',
      description:
        'Retrieves the plaintext content of a wiki in markdown format.\n#### Returns\nReturns `text/markdown` of the wiki content itself.\nIf the request is unsuccessful, plaintext with the error message will be displayed.',
    })
    .input(z.object({ wiki_id: z.string() })),
}
