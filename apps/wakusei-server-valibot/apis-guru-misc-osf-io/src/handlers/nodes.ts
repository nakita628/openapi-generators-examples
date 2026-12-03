import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNodes = os
  .route({
    method: 'GET',
    path: '/nodes/',
    tags: ['Nodes'],
    summary: 'List all nodes',
    description:
      "\nA paginated list of nodes, representing projects and components, on the OSF.\n\nThe returned nodes are those which are public or which the user has access to view.\n\nThe returned nodes are sorted by their `date_modified`, with the most recently updated nodes appearing first.\n\nRegistrations cannot be accessed through this endpoint (use the [registrations](#tag/Registrations) endpoints instead).\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/?filter[title]=reproducibility.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodes = os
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
    v.pipe(
      v.object({
        attributes: v.pipe(
          v.object({
            category: v.pipe(
              v.picklist([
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
              ]),
              v.description('The category of the node, as selected by project contributors.'),
              v.metadata({ readOnly: false }),
            ),
            collection: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            current_user_can_comment: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            current_user_permissions: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            date_created: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The time at which the node was created, as an iso8601 formatted timestamp.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            date_modified: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description('The description of the node.'),
                v.metadata({ readOnly: false }),
              ),
            ),
            fork: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether or not this node represents a fork of another node.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            forked_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            node_license: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            preprint: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            public: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            registration: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            tags: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of strings that describe this node, as entered by project contributors.',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            template_from: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The unique ID of the node from which this node was templated, if this node was created from a template.',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            title: v.pipe(
              v.string(),
              v.description('The title of the node.'),
              v.metadata({ readOnly: false }),
            ),
          }),
          v.description('The properties of the node entity.'),
          v.metadata({ readOnly: false }),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the node entity.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.partial(
              v.object({
                html: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("A link to the node's page on the OSF."),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('A link to the canonical API endpoint of this node.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('URLs to alternative representations of the node entity.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        relationships: v.optional(
          v.pipe(
            v.partial(
              v.object({
                affiliated_institutions: v.pipe(
                  v.string(),
                  v.description('A link to the list of institutions this node is affiliated with.'),
                  v.metadata({ readOnly: true }),
                ),
                children: v.pipe(
                  v.string(),
                  v.description("A link to the list of this node's children (components)."),
                  v.metadata({ readOnly: true }),
                ),
                citation: v.pipe(
                  v.string(),
                  v.description('A link to the citation details of this node.'),
                  v.metadata({ readOnly: true }),
                ),
                comments: v.pipe(
                  v.string(),
                  v.description('A link to the list of comments on this node.'),
                  v.metadata({ readOnly: true }),
                ),
                contributors: v.pipe(
                  v.string(),
                  v.description('A link to the list of contributors on this node.'),
                  v.metadata({ readOnly: true }),
                ),
                draft_registrations: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                files: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of storage providers that have been enabled on this node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                forked_from: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node which this node was forked from, if this node is a fork.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                forks: v.pipe(
                  v.string(),
                  v.description('A link to the list of nodes that are forks of this node.'),
                  v.metadata({ readOnly: true }),
                ),
                identifiers: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                license: v.pipe(
                  v.string(),
                  v.description('A link to the license that has been applied to this node.'),
                  v.metadata({ readOnly: true }),
                ),
                linked_nodes: v.pipe(
                  v.string(),
                  v.description('A link to the list of nodes that are linked to the current node.'),
                  v.metadata({ readOnly: true }),
                ),
                logs: v.pipe(
                  v.string(),
                  v.description('A link to the list of log actions pertaining to this node.'),
                  v.metadata({ readOnly: true }),
                ),
                node_links: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                parent: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                preprints: v.pipe(
                  v.string(),
                  v.description('A link to the list of preprints that this node relates to.'),
                  v.metadata({ readOnly: true }),
                ),
                registrations: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of registrations that have been created from this node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                root: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                template_node: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                view_only_links: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of view only links that have been created for this node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                wikis: v.pipe(
                  v.string(),
                  v.description('A link to the list of wiki pages for this node.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the node entity.',
            ),
            v.metadata({ readOnly: false }),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type identifier of the node entity (`nodes`).'),
          v.metadata({ readOnly: false }),
        ),
      }),
      v.metadata({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeId = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/',
    tags: ['Nodes'],
    summary: 'Retrieve a node',
    description:
      'Retrieves the details of a given node (project or component).\n#### Permissions\nOnly project contributors may retrieve the details of a private node. Attempting to retreive a private node for which you are not a contributor will result in a **403 Forbidden** response.\n\nAuthentication is not required to view the details of a public node, as public nodes give read-only access to everyone.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNodesNodeId = os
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
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNodesNodeId = os
  .route({
    method: 'PATCH',
    path: '/nodes/{node_id}/',
    tags: ['Nodes'],
    summary: 'Update a node',
    description:
      'Updates a node by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nNodes can be updated with either a **PUT** or **PATCH** request. The `title` and `category` fields are mandatory in a **PUT** request, and optional in a **PATCH**.\n#### Permissions\nOnly write contributors may update a node. Attempting to update a node for which you do not have write access will result in a **403 Forbidden** response.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdAddons = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/addons/',
    tags: ['Nodes'],
    summary: 'List all addons',
    description:
      "\nA paginated list of addons connected to the given node or project.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of at most 10 addon objects. Each resource in the array is a separate addon object and contains the full representation of the addon, meaning additional requests to a addon's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdAddonsProvider = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/addons/{provider}/',
    tags: ['Nodes'],
    summary: 'Retrieve an addon',
    description:
      'Retrieve details of an individual addon connected to this node.\n#### Permissions\nNodeSettings that are attached to public nodes will give read-only access to everyone. Private nodes require explicit read permission. Write and admin access are the same for public and private nodes. Administrators on a parent node have implicit read permissions for all child nodes.\nAny users with write or admin access to the node are able to deauthorize an enabled addon, but only the addon authorizer is able to change the configuration (i.e. selected folder) of an already-configured NodeSettings entity.\n#### Returns\nReturns a JSON object with a `data` key containing the details of the requested addon, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNodesNodeIdAddonsProvider = os
  .route({
    method: 'PATCH',
    path: '/nodes/{node_id}/addons/{provider}/',
    tags: ['Nodes'],
    summary: 'Update an addon',
    description:
      'Updates a node addon by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nNode addon can be updated with either a **PUT** or **PATCH** request. The `external_account_id`, `enabled`, and `folder_id` fields are mandatory in a **PUT**, and optional in **PATCH**. Non-string values will be accepted and stringified, however we make no promises about the stringification output.\n\nTo delete or deauthorize a node addon, issue a **PUT** with all fields set to `null` or `False`, or a **PATCH** with enabled set `False`.\n#### Permissions\nNodeSettings that are attached to public nodes will give read-only access to everyone. Private nodes require explicit read permission. Write and admin access are the same for public and private nodes. Administrators on a parent node have implicit read permissions for all child nodes.\nAny users with write or admin access to the node are able to deauthorize an enabled addon, but only the addon authorizer is able to change the configuration (i.e. selected folder) of an already-configured NodeSettings entity.\n\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node addon, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdAddonsProviderFolders = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/addons/{provider}/folders/',
    tags: ['Nodes'],
    summary: 'List all addon folders',
    description:
      "\nA paginated list of folders retrieved from the associated third-party (provider) service.\n#### Permissions\nFolders are visible only to the user that authorized the addon.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of addon folder objects. Each resource in the array is a separate addon folder object and contains the full representation of the addon folder, meaning additional requests to a addon folder's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
  })
  .input(v.object({ node_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdChildren = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/children/',
    tags: ['Nodes'],
    summary: 'List all child nodes',
    description:
      "\nA paginated list of the next level child nodes for the given node. The returned nodes are sorted by their `date_modified`, with the most recently updated child nodes appearing first.\n\nThe list will include child nodes that are public, as well as child nodes that are private, if the authenticated user has permission to view them.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 child nodes. If the given node has zero child nodes, the `data` key will contain an empty array. Each resource in the array is a separate node object and contains the full representation of the child node, meaning additional requests to the child node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/children/?filter[title]=reproducibility.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdChildren = os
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
    v.object({
      node_id: v.string(),
      attributes: v.pipe(
        v.object({
          category: v.pipe(
            v.picklist([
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
            ]),
            v.description('The category of the node, as selected by project contributors.'),
            v.metadata({ readOnly: false }),
          ),
          collection: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          current_user_can_comment: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          current_user_permissions: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          date_created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          date_modified: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of the node.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          fork: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether or not this node represents a fork of another node.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          forked_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          node_license: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          preprint: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          public: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          registration: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'A list of strings that describe this node, as entered by project contributors.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          template_from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          title: v.pipe(
            v.string(),
            v.description('The title of the node.'),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.description('The properties of the node entity.'),
        v.metadata({ readOnly: false }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the node entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              html: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("A link to the node's page on the OSF."),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A link to the canonical API endpoint of this node.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('URLs to alternative representations of the node entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      relationships: v.optional(
        v.pipe(
          v.partial(
            v.object({
              affiliated_institutions: v.pipe(
                v.string(),
                v.description('A link to the list of institutions this node is affiliated with.'),
                v.metadata({ readOnly: true }),
              ),
              children: v.pipe(
                v.string(),
                v.description("A link to the list of this node's children (components)."),
                v.metadata({ readOnly: true }),
              ),
              citation: v.pipe(
                v.string(),
                v.description('A link to the citation details of this node.'),
                v.metadata({ readOnly: true }),
              ),
              comments: v.pipe(
                v.string(),
                v.description('A link to the list of comments on this node.'),
                v.metadata({ readOnly: true }),
              ),
              contributors: v.pipe(
                v.string(),
                v.description('A link to the list of contributors on this node.'),
                v.metadata({ readOnly: true }),
              ),
              draft_registrations: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                ),
                v.metadata({ readOnly: true }),
              ),
              files: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of storage providers that have been enabled on this node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              forked_from: v.pipe(
                v.string(),
                v.description(
                  'A link to the node which this node was forked from, if this node is a fork.',
                ),
                v.metadata({ readOnly: true }),
              ),
              forks: v.pipe(
                v.string(),
                v.description('A link to the list of nodes that are forks of this node.'),
                v.metadata({ readOnly: true }),
              ),
              identifiers: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                ),
                v.metadata({ readOnly: true }),
              ),
              license: v.pipe(
                v.string(),
                v.description('A link to the license that has been applied to this node.'),
                v.metadata({ readOnly: true }),
              ),
              linked_nodes: v.pipe(
                v.string(),
                v.description('A link to the list of nodes that are linked to the current node.'),
                v.metadata({ readOnly: true }),
              ),
              logs: v.pipe(
                v.string(),
                v.description('A link to the list of log actions pertaining to this node.'),
                v.metadata({ readOnly: true }),
              ),
              node_links: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                ),
                v.metadata({ readOnly: true }),
              ),
              parent: v.pipe(
                v.string(),
                v.description(
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              preprints: v.pipe(
                v.string(),
                v.description('A link to the list of preprints that this node relates to.'),
                v.metadata({ readOnly: true }),
              ),
              registrations: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of registrations that have been created from this node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              root: v.pipe(
                v.string(),
                v.description(
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              template_node: v.pipe(
                v.string(),
                v.description(
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                ),
                v.metadata({ readOnly: true }),
              ),
              view_only_links: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of view only links that have been created for this node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              wikis: v.pipe(
                v.string(),
                v.description('A link to the list of wiki pages for this node.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description(
            'URLs to other entities or entity collections that have a relationship to the node entity.',
          ),
          v.metadata({ readOnly: false }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the node entity (`nodes`).'),
        v.metadata({ readOnly: false }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdCitation = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/citation/',
    tags: ['Nodes'],
    summary: 'Retrieve citation details',
    description:
      'The citation details for a node, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the node citation.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdCitationStyleId = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/citation/{style_id}/',
    tags: ['Nodes'],
    summary: 'Retrieve a styled citation',
    description:
      'The citation for a node in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the node citation, in the requested style.',
  })
  .input(v.object({ style_id: v.string(), node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdComments = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/comments/',
    tags: ['Nodes'],
    summary: 'List all comments',
    description:
      '\nA paginated list of comments related to a given node.\n\nThe returned comments are sorted by their creation date, with the most recent comments appearing first.\n#### Permissions\nComments on public nodes are given read-only access to everyone.\n\nIf the node comment-level is `private`, only contributors have permission to comment.\n\nIf the comment-level is `public`, any logged-in OSF user can comment.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include comments that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/comments/?filter[target_id]=jg7sezmdnt93\n\nNodes may be filtered by their `deleted`, `target_id`, `date_created`, `date_modified`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting `true` or `false` in the query will cause the match to fail.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdComments = os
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
    v.object({
      node_id: v.string(),
      attributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              can_edit: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the current user has permission to edit this comment',
                ),
                v.metadata({ readOnly: true }),
              ),
              content: v.pipe(
                v.string(),
                v.description('The content of the comment.'),
                v.metadata({ readOnly: false }),
              ),
              date_created: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The time at which the comment was created, as an iso8601 formatted timestamp.',
                ),
                v.metadata({ readOnly: true }),
              ),
              date_modified: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                ),
                v.metadata({ readOnly: true }),
              ),
              deleted: v.pipe(
                v.boolean(),
                v.description('Whether or not the comment is deleted.'),
                v.metadata({ readOnly: true }),
              ),
              has_children: v.pipe(
                v.boolean(),
                v.description('Whether or not the comment has replies.'),
                v.metadata({ readOnly: true }),
              ),
              has_report: v.pipe(
                v.boolean(),
                v.description('Whether or not the comment the current user reported this as spam.'),
                v.metadata({ readOnly: true }),
              ),
              is_abuse: v.pipe(
                v.boolean(),
                v.description('Whether or not the comment is flagged or confirmed spam.'),
                v.metadata({ readOnly: true }),
              ),
              is_ham: v.pipe(
                v.boolean(),
                v.description('Whether or not an admin checked the legitimacy of this comment.'),
                v.metadata({ readOnly: true }),
              ),
              modified: v.pipe(
                v.boolean(),
                v.description('Whether or not the comment has been edited.'),
                v.metadata({ readOnly: true }),
              ),
              page: v.pipe(
                v.string(),
                v.description(
                  'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                ),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('The properties of the comment entity.'),
          v.metadata({ readOnly: false }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The identifier of the comment entity.'),
        v.metadata({ readOnly: true }),
      ),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A link to the detail page for the comment.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('URLs to alternative representations of the comment entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      relationships: v.optional(
        v.pipe(
          v.partial(
            v.object({
              node: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A relationship to the node the comment is on.'),
                v.metadata({ readOnly: true }),
              ),
              replies: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A relationship to the replies to the comment.'),
                v.metadata({ readOnly: true }),
              ),
              reports: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A relationship to the reports connected to the comment.'),
                v.metadata({ readOnly: true }),
              ),
              target: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A relationship to the target of the comment.'),
                v.metadata({ readOnly: true }),
              ),
              user: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A relationship to the user who created the comment.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description(
            'URLs to other entities or entity collections that have a relationship to the comment entity.',
          ),
          v.metadata({ readOnly: false }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type identifier of the comment entity (`comments`).'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdContributors = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/contributors/',
    tags: ['Nodes'],
    summary: 'List all contributors',
    description:
      'A paginated list of the node\'s contributors, sorted by their index.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdContributors = os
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
    v.object({
      node_id: v.string(),
      attributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bibliographic: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                ),
                v.metadata({ readOnly: false }),
              ),
              index: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The position of this contributor in the list of project contributors and in project citations.',
                ),
                v.metadata({ readOnly: false }),
              ),
              permission: v.pipe(
                v.picklist(['read', 'write', 'admin']),
                v.description(
                  "The permission level of the contributor. The default value is 'write'.",
                ),
                v.metadata({ readOnly: false }),
              ),
              unregistered_contributor: v.pipe(
                v.string(),
                v.description(
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                ),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('The properties of the contributor entity.'),
          v.metadata({ readOnly: false }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A link to the the canonical API endpoint for the contributor.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('URLs to alternative representations of the contributor entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      relationships: v.pipe(
        v.object({
          node: v.pipe(
            v.string(),
            v.description(
              'A relationship to the node that was created for the preprint, or from which the preprint was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
          user: v.pipe(
            v.string(),
            v.description(
              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
            ),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
        ),
        v.metadata({ readOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the contributor entity (`contributors`).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdContributorsUserId = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/contributors/{user_id}/',
    tags: ['Nodes'],
    summary: 'Retrieve a contributor',
    description:
      'Retrieves the details of a given contributor.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNodesNodeIdContributorsUserId = os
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
  .input(v.object({ node_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNodesNodeIdContributorsUserId = os
  .route({
    method: 'PATCH',
    path: '/nodes/{node_id}/contributors/{user_id}/',
    tags: ['Nodes'],
    summary: 'Update a contributor',
    description:
      'Updates a contributor by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nContributors can be updated with either a **PUT** or **PATCH** request. Since this endpoint has no mandatory attributes, PUT and PATCH are functionally the same.\n#### Permissions\nOnly project administrators can update the contributors on a node.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nIf the given user is not already in the contributor list, a 404 Not Found error will be returned. A node must always have at least one admin, and any attempt to downgrade the permissions of a sole admin will result in a 400 Bad Request error.',
  })
  .input(
    v.object({
      node_id: v.string(),
      user_id: v.string(),
      attributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bibliographic: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                ),
                v.metadata({ readOnly: false }),
              ),
              index: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The position of this contributor in the list of project contributors and in project citations.',
                ),
                v.metadata({ readOnly: false }),
              ),
              permission: v.pipe(
                v.picklist(['read', 'write', 'admin']),
                v.description(
                  "The permission level of the contributor. The default value is 'write'.",
                ),
                v.metadata({ readOnly: false }),
              ),
              unregistered_contributor: v.pipe(
                v.string(),
                v.description(
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                ),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('The properties of the contributor entity.'),
          v.metadata({ readOnly: false }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A link to the the canonical API endpoint for the contributor.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('URLs to alternative representations of the contributor entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      relationships: v.pipe(
        v.object({
          node: v.pipe(
            v.string(),
            v.description(
              'A relationship to the node that was created for the preprint, or from which the preprint was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
          user: v.pipe(
            v.string(),
            v.description(
              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
            ),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
        ),
        v.metadata({ readOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the contributor entity (`contributors`).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdDraftRegistrations = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/draft_registrations/',
    tags: ['Nodes'],
    summary: 'List all draft registrations',
    description:
      "A paginated list of all of the draft registrations of a given node.\n\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view draft registrations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 draft registrations. Each resource in the array is a separate draft registration object and contains the full representation of the draft registration, meaning additional requests to a draft registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdDraftRegistrations = os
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
    v.object({
      node_id: v.string(),
      attributes: v.pipe(
        v.partial(
          v.object({
            category: v.pipe(
              v.string(),
              v.description('The category of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
            current_user_permissions: v.pipe(
              v.array(v.string()),
              v.description('The current users permission level for the Draft Registration.'),
              v.metadata({ readOnly: true }),
            ),
            datetime_initiated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            datetime_updated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
            has_project: v.pipe(
              v.boolean(),
              v.description(
                'This indicates whether a Draft Registration was branched from a project.',
              ),
              v.metadata({ readOnly: true }),
            ),
            node_license: v.partial(
              v.object({
                copyright_holders: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('A copyright holders for the license.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                  v.description('A list of names of copyright holders for the license.'),
                  v.metadata({ readOnly: false }),
                ),
                year: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The year the copyright was made.'),
                  v.metadata({ readOnly: false }),
                ),
              }),
            ),
            registration_metadata: v.pipe(
              v.object({}),
              v.description('This is a legacy format for `registration_responses`.'),
              v.metadata({ readOnly: false }),
            ),
            registration_responses: v.pipe(
              v.object({}),
              v.description(
                'A dictionary of question IDs and responses from the registration schema.',
              ),
              v.metadata({ readOnly: false }),
            ),
            tags: v.pipe(
              v.array(v.string()),
              v.description('The searchable tags of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
            title: v.pipe(
              v.string(),
              v.description('The title of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description('The properties of the Draft Registration entity.'),
        v.metadata({ readOnly: false }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the draft registration entity.'),
        v.metadata({ readOnly: true }),
      ),
      links: v.pipe(
        v.object({
          html: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("A link to the draft registration's page on the OSF."),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.description('URLs to alternative representations of the draft registration entity.'),
        v.metadata({ readOnly: true }),
      ),
      relationships: v.pipe(
        v.partial(
          v.object({
            branched_from: v.pipe(
              v.string(),
              v.description('A link to the node that this draft registration was created from.'),
              v.metadata({ readOnly: true }),
            ),
            initiator: v.pipe(
              v.string(),
              v.description('A link to the user who initiated the draft registration.'),
              v.metadata({ readOnly: true }),
            ),
            registration_schema: v.pipe(
              v.string(),
              v.description(
                'A link to the detailed registration schema that this draft conforms to.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type identifier of the draft registration entity (`draft_registrations`).',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdDraftRegistrationsDraftId = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/draft_registrations/{draft_id}/',
    tags: ['Draft Registrations'],
    summary: 'Retrieve a Draft Registration',
    description:
      "Retrieve the details of a given draft registration.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(v.object({ node_id: v.string(), draft_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNodesNodeIdDraftRegistrationsDraftId = os
  .route({
    method: 'DELETE',
    path: '/nodes/{node_id}/draft_registrations/{draft_id}/',
    tags: ['Nodes'],
    summary: 'Delete a draft registration',
    description:
      'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly project administrators may delete draft registrations.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
    successStatus: 204,
  })
  .input(v.object({ node_id: v.string(), draft_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNodesNodeIdDraftRegistrationsDraftId = os
  .route({
    method: 'PATCH',
    path: '/nodes/{node_id}/draft_registrations/{draft_id}/',
    tags: ['Nodes'],
    summary: 'Update a draft registration',
    description:
      'Updates a draft registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nDraft Registrations contain Registration questions that will become part of the Registration. Answer the questions in the draft registration supplement by sending update requests until you are ready to submit the draft.\n\nThe registration supplement of a draft registration cannot be updated after the draft has been created.\n\nWhen updating a draft registration, `registration_metadata` is required. It must be a dictionary with keys as question ids in the registration form, and values as nested dictionaries matching the specific format in the [registration schema](TODO: link me pls).\n\nIf a question is multiple-choice, the question response must exactly match one of the possible choices.\n#### Permissions\nOnly project administrators may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(
    v.object({
      node_id: v.string(),
      draft_id: v.string(),
      attributes: v.pipe(
        v.partial(
          v.object({
            category: v.pipe(
              v.string(),
              v.description('The category of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
            current_user_permissions: v.pipe(
              v.array(v.string()),
              v.description('The current users permission level for the Draft Registration.'),
              v.metadata({ readOnly: true }),
            ),
            datetime_initiated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            datetime_updated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
            has_project: v.pipe(
              v.boolean(),
              v.description(
                'This indicates whether a Draft Registration was branched from a project.',
              ),
              v.metadata({ readOnly: true }),
            ),
            node_license: v.partial(
              v.object({
                copyright_holders: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('A copyright holders for the license.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                  v.description('A list of names of copyright holders for the license.'),
                  v.metadata({ readOnly: false }),
                ),
                year: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The year the copyright was made.'),
                  v.metadata({ readOnly: false }),
                ),
              }),
            ),
            registration_metadata: v.pipe(
              v.object({}),
              v.description('This is a legacy format for `registration_responses`.'),
              v.metadata({ readOnly: false }),
            ),
            registration_responses: v.pipe(
              v.object({}),
              v.description(
                'A dictionary of question IDs and responses from the registration schema.',
              ),
              v.metadata({ readOnly: false }),
            ),
            tags: v.pipe(
              v.array(v.string()),
              v.description('The searchable tags of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
            title: v.pipe(
              v.string(),
              v.description('The title of the Draft Registration.'),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description('The properties of the Draft Registration entity.'),
        v.metadata({ readOnly: false }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the draft registration entity.'),
        v.metadata({ readOnly: true }),
      ),
      links: v.pipe(
        v.object({
          html: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("A link to the draft registration's page on the OSF."),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.description('URLs to alternative representations of the draft registration entity.'),
        v.metadata({ readOnly: true }),
      ),
      relationships: v.pipe(
        v.partial(
          v.object({
            branched_from: v.pipe(
              v.string(),
              v.description('A link to the node that this draft registration was created from.'),
              v.metadata({ readOnly: true }),
            ),
            initiator: v.pipe(
              v.string(),
              v.description('A link to the user who initiated the draft registration.'),
              v.metadata({ readOnly: true }),
            ),
            registration_schema: v.pipe(
              v.string(),
              v.description(
                'A link to the detailed registration schema that this draft conforms to.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type identifier of the draft registration entity (`draft_registrations`).',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdFiles = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/files/',
    tags: ['Nodes'],
    summary: 'List all storage providers',
    description:
      'List of all storage providers that are configured for this node\n\nUsers of the OSF may access their data on a [number of cloud-storage services](https://api.osf.io/v2/#storage-providers) that have integrations with the OSF. We call these **providers**. By default, every node has access to the OSF-provided storage but may use as many of the supported providers as desired.\n\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nNote: In the OSF filesystem model, providers are treated as folders, but with special properties that distinguish them from regular folders. Every provider folder is considered a root folder, and may not be deleted through the regular file API.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdFilesProvidersProvider = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/files/providers/{provider}/',
    tags: ['Nodes'],
    summary: 'Retrieve a storage provider',
    description:
      'Retrieves the details of a storage provider enabled on this node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdFilesProvider = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/files/{provider}/',
    tags: ['Nodes'],
    summary: 'List all node files',
    description:
      "List of all the files/folders that are attached to your project for a given storage provider.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object and contains the full representation of the file.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\n\nYou can optionally request that the response only include files that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/files/osfstorage/?filter[kind]=file\n\nNode files may be filtered by `id`, `name`, `node`, `kind`, `path`, `provider`, `size`, and `last_touched`.\n\n### Waterbutler API actions\n\nFiles can be modified through the Waterbutler API routes found in `links` (`new_folder`, `move`, `upload`, `download`, and `delete`).\n\n#### Download (files)\n\nTo download a file, issue a GET request against the download link. The response will have the Content-Disposition header set, which will will trigger a download in a browser.\n\n#### Create Subfolder (folders)\n\nYou can create a subfolder of an existing folder by issuing a PUT request against the new_folder link. The ?kind=folder portion of the query parameter is already included in the new_folder link. The name of the new subfolder should be provided in the name query parameter. The response will contain a WaterButler folder entity. If a folder with that name already exists in the parent directory, the server will return a 409 Conflict error response.\n\n#### Upload New File (folders)\n\nTo upload a file to a folder, issue a PUT request to the folder's upload link with the raw file data in the request body, and the kind and name query parameters set to 'file' and the desired name of the file. The response will contain a WaterButler file entity that describes the new file. If a file with the same name already exists in the folder, the server will return a 409 Conflict error response.\n\n#### Update Existing File (file)\n\nTo update an existing file, issue a PUT request to the file's upload link with the raw file data in the request body and the kind query parameter set to \"file\". The update action will create a new version of the file. The response will contain a WaterButler file entity that describes the updated file.\n\n#### Rename (files, folders)\n\nTo rename a file or folder, issue a POST request to the move link with the action body parameter set to \"rename\" and the rename body parameter set to the desired name. The response will contain either a folder entity or file entity with the new name.\n\n#### Move & Copy (files, folders)\n\nMove and copy actions both use the same request structure, a POST to the move url, but with different values for the action body parameters. The path parameter is also required and should be the OSF path attribute of the folder being written to. The rename and conflict parameters are optional. If you wish to change the name of the file or folder at its destination, set the rename parameter to the new name. The conflict param governs how name clashes are resolved. Possible values are replace and keep. replace is the default and will overwrite the file that already exists in the target folder. keep will attempt to keep both by adding a suffix to the new file's name until it no longer conflicts. The suffix will be ' (x)' where x is a increasing integer starting from 1. This behavior is intended to mimic that of the OS X Finder. The response will contain either a folder entity or file entity with the new name.\nFiles and folders can also be moved between nodes and providers. The resource parameter is the id of the node under which the file/folder should be moved. It must agree with the path parameter, that is the path must identify a valid folder under the node identified by resource. Likewise, the provider parameter may be used to move the file/folder to another storage provider, but both the resource and path parameters must belong to a node and folder already extant on that provider. Both resource and provider default to the current node and providers.\nIf a moved/copied file is overwriting an existing file, a 200 OK response will be returned. Otherwise, a 201 Created will be returned.\n\n#### Delete (file, folders)\n\nTo delete a file or folder send a DELETE request to the delete link. Nothing will be returned in the response body.",
  })
  .input(v.object({ node_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdFilesProviderPath = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/files/{provider}/{path}/',
    tags: ['Nodes'],
    summary: 'Retrieve a file',
    description:
      'Retrieves the details of a file attached to given node (project or component) for the given storage provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ node_id: v.string(), provider: v.string(), path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdForks = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/forks/',
    tags: ['Nodes'],
    summary: 'List all forks of this node',
    description:
      "\nA paginated list of the current node's forks. The returned fork nodes are sorted by their `forked_date`, with the most recently forked nodes appearing first.\n\nForking a project creates a copy of an existing node and all of its contents. The fork always points back to the original node, forming a network of nodes.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 forked nodes. If the current node has zero forked nodes, the `data` key will contain an empty array. Each resource in the array is a separate node object and contains the full representation of the forked node, meaning additional requests to the forked node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdForks = os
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
    v.object({
      node_id: v.string(),
      attributes: v.pipe(
        v.object({
          category: v.pipe(
            v.picklist([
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
            ]),
            v.description('The category of the node, as selected by project contributors.'),
            v.metadata({ readOnly: false }),
          ),
          collection: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          current_user_can_comment: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          current_user_permissions: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          date_created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          date_modified: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of the node.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          fork: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether or not this node represents a fork of another node.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          forked_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          node_license: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          preprint: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          public: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          registration: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'A list of strings that describe this node, as entered by project contributors.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          template_from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          title: v.pipe(
            v.string(),
            v.description('The title of the node.'),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.description('The properties of the node entity.'),
        v.metadata({ readOnly: false }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the node entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              html: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("A link to the node's page on the OSF."),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A link to the canonical API endpoint of this node.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('URLs to alternative representations of the node entity.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      relationships: v.optional(
        v.pipe(
          v.partial(
            v.object({
              affiliated_institutions: v.pipe(
                v.string(),
                v.description('A link to the list of institutions this node is affiliated with.'),
                v.metadata({ readOnly: true }),
              ),
              children: v.pipe(
                v.string(),
                v.description("A link to the list of this node's children (components)."),
                v.metadata({ readOnly: true }),
              ),
              citation: v.pipe(
                v.string(),
                v.description('A link to the citation details of this node.'),
                v.metadata({ readOnly: true }),
              ),
              comments: v.pipe(
                v.string(),
                v.description('A link to the list of comments on this node.'),
                v.metadata({ readOnly: true }),
              ),
              contributors: v.pipe(
                v.string(),
                v.description('A link to the list of contributors on this node.'),
                v.metadata({ readOnly: true }),
              ),
              draft_registrations: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                ),
                v.metadata({ readOnly: true }),
              ),
              files: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of storage providers that have been enabled on this node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              forked_from: v.pipe(
                v.string(),
                v.description(
                  'A link to the node which this node was forked from, if this node is a fork.',
                ),
                v.metadata({ readOnly: true }),
              ),
              forks: v.pipe(
                v.string(),
                v.description('A link to the list of nodes that are forks of this node.'),
                v.metadata({ readOnly: true }),
              ),
              identifiers: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                ),
                v.metadata({ readOnly: true }),
              ),
              license: v.pipe(
                v.string(),
                v.description('A link to the license that has been applied to this node.'),
                v.metadata({ readOnly: true }),
              ),
              linked_nodes: v.pipe(
                v.string(),
                v.description('A link to the list of nodes that are linked to the current node.'),
                v.metadata({ readOnly: true }),
              ),
              logs: v.pipe(
                v.string(),
                v.description('A link to the list of log actions pertaining to this node.'),
                v.metadata({ readOnly: true }),
              ),
              node_links: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                ),
                v.metadata({ readOnly: true }),
              ),
              parent: v.pipe(
                v.string(),
                v.description(
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              preprints: v.pipe(
                v.string(),
                v.description('A link to the list of preprints that this node relates to.'),
                v.metadata({ readOnly: true }),
              ),
              registrations: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of registrations that have been created from this node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              root: v.pipe(
                v.string(),
                v.description(
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              template_node: v.pipe(
                v.string(),
                v.description(
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                ),
                v.metadata({ readOnly: true }),
              ),
              view_only_links: v.pipe(
                v.string(),
                v.description(
                  'A link to the list of view only links that have been created for this node.',
                ),
                v.metadata({ readOnly: true }),
              ),
              wikis: v.pipe(
                v.string(),
                v.description('A link to the list of wiki pages for this node.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description(
            'URLs to other entities or entity collections that have a relationship to the node entity.',
          ),
          v.metadata({ readOnly: false }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the node entity (`nodes`).'),
        v.metadata({ readOnly: false }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdIdentifiers = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/identifiers/',
    tags: ['Nodes'],
    summary: 'List all identifiers',
    description:
      'List all identifiers associated with a given node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of identifiers. Each resource in the array is a separate identifier object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/identifiers/?filter[category]=ark\n\nIdentifiers may be filtered by their `category` e.g `ark` or `doi`.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdInstitutions = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/institutions/',
    tags: ['Nodes'],
    summary: 'List all institutions',
    description:
      'List of all institutions affiliated with this node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 affilited institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdLinkedNodes = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/linked_nodes/',
    tags: ['Nodes'],
    summary: 'List all linked nodes',
    description:
      'List of all nodes linked to the given node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/?filter[title]=reproducibility.\n\nNodes may be filtered by their `title`, `category`, `description`, `public`, `registration`, or `tags`. `title`, `description`, and `category` are string fields and will be filteres using simple substring matching. `public`, `registration` are boolean and can be filtered using truthy values, such as `true`, `false`, `0`, `1`. `tags` is an array of simple strings.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdLogs = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/logs/',
    tags: ['Nodes'],
    summary: 'List all logs',
    description:
      "A paginated list of all logs associated with a given node.\n\nThe returned logs are sorted by their `date`, with the most recents logs appearing first.\n\nThis list includes the logs of the specified node as well as the logs of that node's children to which the current user has read-only access.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 logs. Each resource in the array is a separate logs object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include logs that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/logs/?filter[action]=made_private.\n\nNodes may be filtered by their `action`, and `date`.",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdPreprints = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/preprints/',
    tags: ['Nodes'],
    summary: 'List all preprints',
    description:
      'A paginated list of preprints related to a given node. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n\n**Note: This API endpoint is under active development, and is subject to change in the future.**\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdRegistrations = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/registrations/',
    tags: ['Nodes'],
    summary: 'List all registrations',
    description:
      'List of all registrations of the given node.\n#### Returns\n\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 registrations. Each resource in the array is a separate registrations object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include registrations that match your filters by utilizing the filter query parameter, e.g. https://api.osf.io/v2/registrations/?filter[title]=open.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.',
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdViewOnlyLinks = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/view_only_links/',
    tags: ['Nodes'],
    summary: 'List all view only links',
    description:
      "List of view only links on a node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 view only links. Each resource in the array is a view only link object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Permissions\n\nView only links on a node, public or private, are readable and writeable only by users that are administrators on the node.\n\n#### Filtering\n\nYou can optionally request that the response only include view only links that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/view_only_links/?filter[anonymous]=true.\n\nView Only Links may be filtered based on their `name`, `anonymous` and `date_created` fields. Possible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdViewOnlyLinksLinkId = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/view_only_links/{link_id}/',
    tags: ['Nodes'],
    summary: 'Retrieve a view only link',
    description:
      'Retrieves the details of a view only link on a node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Permissions\n\nView only links on a node, public or private, are readable and writeable only by users that are administrators on the node.',
  })
  .input(v.object({ node_id: v.string(), link_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdWikis = os
  .route({
    method: 'GET',
    path: '/nodes/{node_id}/wikis/',
    tags: ['Nodes'],
    summary: 'List all wikis',
    description:
      "List of wiki pages on a node.\n#### Returns\nPaginated list of the node's current wiki page versions ordered by their date_modified. Each resource contains the full representation of the wiki, meaning additional requests to an individual wiki's detail view are not necessary.\n\nNote that if an anonymous view_only key is being used, the user relationship will not be exposed.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nWiki pages can be filtered based on their `name` and `date_modified` fields.\n+ `filter[name]=<Str>` -- filter wiki pages by name\n+ `filter[date_modified][comparison_operator]=YYYY-MM-DDTH:M:S` -- filter wiki pages based on date modified.\n\nPossible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
  })
  .input(v.object({ node_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
