import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRegistrations = os
  .route({
    method: 'GET',
    path: '/registrations/',
    tags: ['Registrations'],
    summary: 'List all registrations',
    description:
      "A paginated list of registrations on the OSF to which the user has access.\n\nThe returned registrations are those which are public or which the user has access to view.\n\nNon-registered nodes cannot be accessed through this endpoint (use the [nodes](#Nodes_nodes_list) endpoints instead).\n\n#### Registrations\nA registration on the OSF creates a frozen, time-stamped version of a project that cannot be edited or deleted. The *original project* can still be edited, while the registered version cannot.\n\nRegistrations can be made public immediately or embargoed for up to 4 years.\n\n#### Withdrawals\nRegistrations cannot be deleted, but they can be withdrawn. Withdrawing a registration removes the content of the registration but leaves behind basic metadata. A withdrawn registration will display a limited subset of information, namely, title, description, date_created, date_registered, date_withdrawn, registration, withdrawn, withdrawal_justification, and registration supplement. All other fields will be displayed as null. Additionally, the only relationship that remains accesible for a withdrawn registration is the contributors. All other relationships will return a **403 Forbidden** response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate registration object and contains the full representation of the registration, meaning additional requests to a registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/?filter[title]=open.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationId = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/',
    tags: ['Registrations'],
    summary: 'Retrieve a registration',
    description:
      'Retrieve the details of a given registration.\n#### Permissions\nOnly project contributors may retrieve the details of a registration that is embargoed, or has not yet been made public. Attempting to retrieve a private registration for which you are not a contributor will result in a **403 Forbidden** response.\n\nAuthentication is not required to view the details of a public registration, as public registrations give read-only access to everyone.\n#### Registrations\nA registration on the OSF creates a frozen, time-stamped version of a project that cannot be edited or deleted. The *original project* can still be edited, while the registered version cannot.\n\nRegistrations can be made public immediately or embargoed for up to 4 years.\n\n#### Withdrawals\nRegistrations cannot be deleted, but they can be withdrawn. Withdrawing a registration removes the content of the registration but leaves behind basic metadata. A withdrawn registration will display a limited subset of information, namely, title, description, date_created, date_registered, date_withdrawn, registration, withdrawn, withdrawal_justification, and registration supplement. All other fields will be displayed as null. Additionally, the only relationship that remains accesible for a withdrawn registration is the contributors. All other relationships will return a **403 Forbidden** response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRegistrationsRegistrationId = os
  .route({
    method: 'PATCH',
    path: '/registrations/{registration_id}/',
    tags: ['Registrations'],
    summary: 'Update a registration',
    description:
      "Updates a registration's privacy from **private** to **public**.\n\nRegistrations can be updated with either a **PUT** or **PATCH** request. The `public` field is the only field that can be modified on a registration\n\nRegistrations can only be turned from private to public, not vice versa.\n#### Permissions\nOnly project administrators may update a registration.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(
    v.object({
      registration_id: v.string(),
      attributes: v.pipe(
        v.partial(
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
              v.description('The category of the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            collection: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
            current_user_can_comment: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
              ),
              v.metadata({ readOnly: true }),
            ),
            current_user_permissions: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
              ),
              v.metadata({ readOnly: true }),
            ),
            date_created: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the registered node was created, as an iso8601 formatted timestamp.',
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
                'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            date_registered: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which this registration was created, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            date_withdrawn: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            embargo_end_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            fork: v.pipe(
              v.boolean(),
              v.description('Whether or not this registration represents a fork of another node.'),
              v.metadata({ readOnly: true }),
            ),
            node_license: v.pipe(
              v.string(),
              v.description(
                'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
              ),
              v.metadata({ readOnly: true }),
            ),
            pending_embargo_approval: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the embargo associated with this registration is pending approval from project administrators.',
              ),
              v.metadata({ readOnly: true }),
            ),
            pending_registration_approval: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the registration is pending approval from project administrators.',
              ),
              v.metadata({ readOnly: true }),
            ),
            pending_withdrawal: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the registration is pending approval for withdrawal from project administrators.',
              ),
              v.metadata({ readOnly: true }),
            ),
            preprint: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              ),
              v.metadata({ readOnly: true }),
            ),
            public: v.pipe(
              v.boolean(),
              v.description('Whether or not the registration is publicly visible.'),
              v.metadata({ readOnly: false }),
            ),
            registered_meta: v.pipe(
              v.string(),
              v.description('A dictionary with supplemental registration questions and responses.'),
              v.metadata({ readOnly: true }),
            ),
            registration: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
            registration_supplement: v.pipe(
              v.string(),
              v.description('The title of the registration schema this registration conforms to.'),
              v.metadata({ readOnly: true }),
            ),
            tags: v.pipe(
              v.array(v.string()),
              v.description('A list of strings that describe the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            template_from: v.pipe(
              v.string(),
              v.description(
                'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
              ),
              v.metadata({ readOnly: true }),
            ),
            title: v.pipe(
              v.string(),
              v.description('The title of the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            withdrawal_justification: v.pipe(
              v.string(),
              v.description(
                'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
              ),
              v.metadata({ readOnly: true }),
            ),
            withdrawn: v.pipe(
              v.boolean(),
              v.description('Whether or not this registration has been withdrawn.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('The properties of the registration entity.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the registration.'),
        v.metadata({ readOnly: true }),
      ),
      links: v.pipe(
        v.partial(
          v.object({
            html: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description("A link to the registration's page on the OSF."),
              v.metadata({ readOnly: true }),
            ),
            self: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('A link to the canonical API endpoint of this registration.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('URLs to alternative representations of the registrations entity.'),
        v.metadata({ readOnly: true }),
      ),
      relationships: v.pipe(
        v.partial(
          v.object({
            affiliated_institutions: v.pipe(
              v.string(),
              v.description(
                'A link to the list of institutions this registration is affiliated with.',
              ),
              v.metadata({ readOnly: true }),
            ),
            children: v.pipe(
              v.string(),
              v.description("A link to the list of the registered node's children (components)."),
              v.metadata({ readOnly: true }),
            ),
            citation: v.pipe(
              v.string(),
              v.description('A link to the citation details of this registration.'),
              v.metadata({ readOnly: true }),
            ),
            comments: v.pipe(
              v.string(),
              v.description('A link to the list of comments on this registration.'),
              v.metadata({ readOnly: true }),
            ),
            contributors: v.pipe(
              v.string(),
              v.description('A link to the list of contributors on this registration.'),
              v.metadata({ readOnly: true }),
            ),
            files: v.pipe(
              v.string(),
              v.description(
                'A link to the list of storage providers that have been enabled on this registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            forks: v.pipe(
              v.string(),
              v.description('A link to the list of nodes that are forks of this registration.'),
              v.metadata({ readOnly: true }),
            ),
            identifiers: v.pipe(
              v.string(),
              v.description(
                'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
              ),
              v.metadata({ readOnly: true }),
            ),
            linked_nodes: v.pipe(
              v.string(),
              v.description('A link to the list of nodes that are linked to this registration.'),
              v.metadata({ readOnly: true }),
            ),
            logs: v.pipe(
              v.string(),
              v.description('A link to the list of log actions pertaining to this registration.'),
              v.metadata({ readOnly: true }),
            ),
            node_links: v.pipe(
              v.string(),
              v.description(
                'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
              ),
              v.metadata({ readOnly: true }),
            ),
            parent: v.pipe(
              v.string(),
              v.description(
                'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            registered_by: v.pipe(
              v.string(),
              v.description('A link to the user that initiated this registration.'),
              v.metadata({ readOnly: true }),
            ),
            registered_from: v.pipe(
              v.string(),
              v.description('A link to the node that this registration was registered from.'),
              v.metadata({ readOnly: true }),
            ),
            registration_schema: v.pipe(
              v.string(),
              v.description('A link to the metaschema that this registration conforms to.'),
              v.metadata({ readOnly: true }),
            ),
            root: v.pipe(
              v.string(),
              v.description(
                'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            view_only_links: v.pipe(
              v.string(),
              v.description(
                'A link to the list of view only links that have been created for this registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            wikis: v.pipe(
              v.string(),
              v.description('A link to the list of wiki pages for this registration.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the registration entity.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the registration entity (`registrations`).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdChildren = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/children/',
    tags: ['Registrations'],
    summary: 'List all child registrations',
    description:
      '\nA paginated list of children of a registration.\n\nThe list consists of the next level child registrations for the given registration. The returned registrations are sorted by their `date_modified`, with the most recently updated child registrations appearing first.\n\nThe list will include child registrations that are public, as well as child registrations that are private, if the authenticated user has permission to view them.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 child registrations. If the given registration has zero child registrations, the `data` key will contain an empty array. Each resource in the array is a separate registration object and contains the full representation of the child registration.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/children/?filter[title]=reproducibility.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public is a boolean field, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.',
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdCitations = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/citations/',
    tags: ['Registrations'],
    summary: 'List all citation styles',
    description:
      "\nA paginated list of the registration's alternative citation styles\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 citation styles. Each resource in the array is a separate citation styles object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/citations/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdCitationsCitationId = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/citations/{citation_id}/',
    tags: ['Registrations'],
    summary: 'Retrieve a citation',
    description:
      'Retrieves the citation style details for a registration, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the citation style.',
  })
  .input(v.object({ registration_id: v.string(), citation_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdComments = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/comments/',
    tags: ['Registrations'],
    summary: 'List all comments',
    description:
      "\nA paginated list of the registration's comments.\n\nThe returned comments are sorted by their creation date, with the most recent comments appearing first.\n#### Permissions\nComments of public registrations are given read-only access to everyone.\n\nIf the comment-level is `private`, only registration contributors have permission to comment.\n\nIf the comment-level is `public`, any logged-in OSF user can comment.\n\nComments of private registrations are only visible to contributors and administrators on the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include comments that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wuerf/comments/?filter[target]=wuerf\n\nComments may be filtered by their `deleted`, `target`, `date_created`, `date_modified`.\n\nMost fields are string fields and will be filtered using simple substring matching. Deleted is a boolean field, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting `true` or `false` in the query will cause the match to fail.",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdContributors = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/contributors/',
    tags: ['Registrations'],
    summary: 'List all contributors',
    description:
      'A paginated list of all contributors on this registration.\nThe returned contributors are sorted by their index.\n\nContributors are users who can make changes to the registration or, in the case of private registration, have read access to the registration.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed in the contributors list on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 contributors. Each resource in the array contains the full representation of the contributor. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wu3a4/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdContributorsUserId = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/contributors/{user_id}/',
    tags: ['Registrations'],
    summary: 'Retrieve a contributor',
    description:
      'Retrieves the details of a contributor on this registration.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ registration_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdFiles = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/files/',
    tags: ['Registrations'],
    summary: 'List all storage providers',
    description:
      'A paginated list of storage providers enabled on the registration\n\nUsers of the OSF may access their data on a [number of cloud-storage services](https://api.osf.io/v2/#storage-providers) that have integrations with the OSF. We call these **providers**. By default, every node has access to the OSF-provided storage but may use as many of the supported providers as desired.\n\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 files. Each resource in the array is a separate file object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nNote: In the OSF filesystem model, providers are treated as folders, but with special properties that distinguish them from regular folders. Every provider folder is considered a root folder, and may not be deleted through the regular file API.',
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdFilesProvider = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/files/{provider}/',
    tags: ['Registrations'],
    summary: 'List all files',
    description:
      "List of all the registration's files/folders for a given storage provider.\n\n#### Returns\n\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object and contains the full representation of the file.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\n\nYou can optionally request that the response only include files that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/files/osfstorage/?filter[kind]=file\n\nFiles may be filtered by `id`, `name`, `node`, `kind`, `path`, `provider`, `size`, and `last_touched`.",
  })
  .input(v.object({ registration_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdFilesProviderPath = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/files/{provider}/{path}/',
    tags: ['Registrations'],
    summary: 'Retrieve a file',
    description:
      'Retrieves the details of a registration file for the given storage provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested registration file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ registration_id: v.string(), provider: v.string(), path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdForks = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/forks/',
    tags: ['Registrations'],
    summary: 'List all forks',
    description:
      "\nA paginated list of the registration’s forks\n\nThe returned forks are sorted by their `forked_date`, with the most recent forks appearing first.\n\nForking a registration creates a copy of an existing registration and all of its contents.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 forks. If the current registration has no fork, the `data` key will contain an empty array. Each resource in the array is a separate registration object and contains the full representation of the registration's fork.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistrationsRegistrationIdForks = os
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
    v.object({
      registration_id: v.string(),
      attributes: v.pipe(
        v.partial(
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
              v.description('The category of the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            collection: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
            current_user_can_comment: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
              ),
              v.metadata({ readOnly: true }),
            ),
            current_user_permissions: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
              ),
              v.metadata({ readOnly: true }),
            ),
            date_created: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the registered node was created, as an iso8601 formatted timestamp.',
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
                'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            date_registered: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which this registration was created, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            date_withdrawn: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            embargo_end_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
              ),
              v.metadata({ readOnly: true }),
            ),
            fork: v.pipe(
              v.boolean(),
              v.description('Whether or not this registration represents a fork of another node.'),
              v.metadata({ readOnly: true }),
            ),
            node_license: v.pipe(
              v.string(),
              v.description(
                'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
              ),
              v.metadata({ readOnly: true }),
            ),
            pending_embargo_approval: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the embargo associated with this registration is pending approval from project administrators.',
              ),
              v.metadata({ readOnly: true }),
            ),
            pending_registration_approval: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the registration is pending approval from project administrators.',
              ),
              v.metadata({ readOnly: true }),
            ),
            pending_withdrawal: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the registration is pending approval for withdrawal from project administrators.',
              ),
              v.metadata({ readOnly: true }),
            ),
            preprint: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              ),
              v.metadata({ readOnly: true }),
            ),
            public: v.pipe(
              v.boolean(),
              v.description('Whether or not the registration is publicly visible.'),
              v.metadata({ readOnly: false }),
            ),
            registered_meta: v.pipe(
              v.string(),
              v.description('A dictionary with supplemental registration questions and responses.'),
              v.metadata({ readOnly: true }),
            ),
            registration: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
              ),
              v.metadata({ readOnly: true }),
            ),
            registration_supplement: v.pipe(
              v.string(),
              v.description('The title of the registration schema this registration conforms to.'),
              v.metadata({ readOnly: true }),
            ),
            tags: v.pipe(
              v.array(v.string()),
              v.description('A list of strings that describe the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            template_from: v.pipe(
              v.string(),
              v.description(
                'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
              ),
              v.metadata({ readOnly: true }),
            ),
            title: v.pipe(
              v.string(),
              v.description('The title of the registered node.'),
              v.metadata({ readOnly: true }),
            ),
            withdrawal_justification: v.pipe(
              v.string(),
              v.description(
                'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
              ),
              v.metadata({ readOnly: true }),
            ),
            withdrawn: v.pipe(
              v.boolean(),
              v.description('Whether or not this registration has been withdrawn.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('The properties of the registration entity.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the registration.'),
        v.metadata({ readOnly: true }),
      ),
      links: v.pipe(
        v.partial(
          v.object({
            html: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description("A link to the registration's page on the OSF."),
              v.metadata({ readOnly: true }),
            ),
            self: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('A link to the canonical API endpoint of this registration.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('URLs to alternative representations of the registrations entity.'),
        v.metadata({ readOnly: true }),
      ),
      relationships: v.pipe(
        v.partial(
          v.object({
            affiliated_institutions: v.pipe(
              v.string(),
              v.description(
                'A link to the list of institutions this registration is affiliated with.',
              ),
              v.metadata({ readOnly: true }),
            ),
            children: v.pipe(
              v.string(),
              v.description("A link to the list of the registered node's children (components)."),
              v.metadata({ readOnly: true }),
            ),
            citation: v.pipe(
              v.string(),
              v.description('A link to the citation details of this registration.'),
              v.metadata({ readOnly: true }),
            ),
            comments: v.pipe(
              v.string(),
              v.description('A link to the list of comments on this registration.'),
              v.metadata({ readOnly: true }),
            ),
            contributors: v.pipe(
              v.string(),
              v.description('A link to the list of contributors on this registration.'),
              v.metadata({ readOnly: true }),
            ),
            files: v.pipe(
              v.string(),
              v.description(
                'A link to the list of storage providers that have been enabled on this registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            forks: v.pipe(
              v.string(),
              v.description('A link to the list of nodes that are forks of this registration.'),
              v.metadata({ readOnly: true }),
            ),
            identifiers: v.pipe(
              v.string(),
              v.description(
                'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
              ),
              v.metadata({ readOnly: true }),
            ),
            linked_nodes: v.pipe(
              v.string(),
              v.description('A link to the list of nodes that are linked to this registration.'),
              v.metadata({ readOnly: true }),
            ),
            logs: v.pipe(
              v.string(),
              v.description('A link to the list of log actions pertaining to this registration.'),
              v.metadata({ readOnly: true }),
            ),
            node_links: v.pipe(
              v.string(),
              v.description(
                'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
              ),
              v.metadata({ readOnly: true }),
            ),
            parent: v.pipe(
              v.string(),
              v.description(
                'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            registered_by: v.pipe(
              v.string(),
              v.description('A link to the user that initiated this registration.'),
              v.metadata({ readOnly: true }),
            ),
            registered_from: v.pipe(
              v.string(),
              v.description('A link to the node that this registration was registered from.'),
              v.metadata({ readOnly: true }),
            ),
            registration_schema: v.pipe(
              v.string(),
              v.description('A link to the metaschema that this registration conforms to.'),
              v.metadata({ readOnly: true }),
            ),
            root: v.pipe(
              v.string(),
              v.description(
                'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            view_only_links: v.pipe(
              v.string(),
              v.description(
                'A link to the list of view only links that have been created for this registration.',
              ),
              v.metadata({ readOnly: true }),
            ),
            wikis: v.pipe(
              v.string(),
              v.description('A link to the list of wiki pages for this registration.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the registration entity.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the registration entity (`registrations`).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdIdentifiers = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/identifiers/',
    tags: ['Registrations'],
    summary: 'List all identifiers',
    description:
      "A paginated list of the registration's identifiers.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of identifiers. Each resource in the array is a separate identifier object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/identifiers/?filter[category]=ark\n\nIdentifiers may be filtered by their `category` e.g `ark` or `doi`.",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdInstitutions = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/institutions/',
    tags: ['Registrations'],
    summary: 'List all institutions',
    description:
      'A paginated list of institutions affiliated with the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 affiliated institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdLinkedNodes = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/linked_nodes/',
    tags: ['Registrations'],
    summary: 'List all linked nodes',
    description:
      'List of all nodes linked to the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/linked_nodes/?filter[title]=reproducibility/?filter[title]=reproducibility.\n\nNodes may be filtered by their `title`, `category`, `description`, `public`, `registration`, or `tags`. `title`, `description`, and `category` are string fields and will be filteres using simple substring matching. `public`, `registration` are boolean and can be filtered using truthy values, such as `true`, `false`, `0`, `1`. `tags` is an array of simple strings.',
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdLogs = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/logs/',
    tags: ['Registrations'],
    summary: 'List all logs',
    description:
      "A paginated list of the registration's logs.\n\nThe returned logs are sorted by their `date`, with the most recents logs appearing first.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 logs. Each resource in the array is a separate logs object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include logs that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/logs/?filter[action]=made_private.\n\nLogs may be filtered by their `action`, and `date`.",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdViewOnlyLinks = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/view_only_links/',
    tags: ['Registrations'],
    summary: 'List all view only links',
    description:
      "A paginated list of view only links created for this registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 view only links. Each resource in the array is a view only link object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Permissions\n\nView only links on a registration, public or private, are readable and writeable only by users that are administrators on the registration.\n\n#### Filtering\n\nYou can optionally request that the response only include view only links that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wu3a4/view_only_links/?filter[anonymous]=true.\n\nView Only Links may be filtered based on their `name`, `anonymous` and `date_created` fields. Possible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdViewOnlyLinksLinkId = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/view_only_links/{link_id}/',
    tags: ['Registrations'],
    summary: 'Retrieve a view only link',
    description:
      'Retrieves the details of a view only link created from this registration.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Permissions\n\nView only links on a registration, public or private, are readable and writeable only by users that are administrators on the registration.',
  })
  .input(v.object({ registration_id: v.string(), link_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationsRegistrationIdWikis = os
  .route({
    method: 'GET',
    path: '/registrations/{registration_id}/wikis/',
    tags: ['Registrations'],
    summary: 'List all wikis',
    description:
      "A paginated list of the registration's wiki pages\n#### Returns\nA list of all registration's current wiki page versions ordered by their date_modified. Each resource contains the full representation of the wiki, meaning additional requests to an individual wiki's detail view are not necessary.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nWiki pages can be filtered based on their `name` and `date_modified` fields.\n+ `filter[name]=<Str>` -- filter wiki pages by name\n+ `filter[date_modified][comparison_operator]=YYYY-MM-DDTH:M:S` -- filter wiki pages based on date modified.\n\nPossible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
  })
  .input(v.object({ registration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
