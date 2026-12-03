import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPreprints = os
  .route({
    method: 'GET',
    path: '/preprints/',
    tags: ['Preprints'],
    summary: 'List all preprints',
    description:
      '\nA paginated list of preprints from all preprint providers. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/?filter[provider]=socarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPreprints = os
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
    v.pipe(
      v.object({
        attributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                date_created: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the preprint was created, as an iso8601 formatted timestamp.',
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
                    'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_published: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                doi: v.pipe(
                  v.string(),
                  v.description(
                    'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                is_preprint_orphan: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                  ),
                  v.metadata({ readOnly: true }),
                ),
                license_record: v.pipe(
                  v.string(),
                  v.description(
                    'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                subjects: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
              }),
            ),
            v.description('The properties of the preprint entity.'),
            v.metadata({ readOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The identifier of the preprint entity.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.partial(
              v.object({
                doi: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'The URL representation of the DOI entered by the user for the preprint manuscript.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                html: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                preprint_doi: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The URL representation of the OSF assigned DOI for the preprint.'),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('A link to the detail page for the preprint.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('URLs to alternative representations of the preprint entity.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        relationships: v.pipe(
          v.object({
            bibliographic_contributors: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            citation: v.optional(
              v.pipe(
                v.string(),
                v.description('A relationship to the citation of the preprint.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            identifiers: v.optional(
              v.pipe(
                v.string(),
                v.description('A relationship to the identifiers associated with the preprint.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            license: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A relationship to the license that has been applied to the preprint.',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            node: v.pipe(
              v.string(),
              v.description(
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              ),
              v.metadata({ readOnly: false }),
            ),
            primary_file: v.pipe(
              v.string(),
              v.description(
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              ),
              v.metadata({ readOnly: false }),
            ),
            provider: v.pipe(
              v.string(),
              v.description(
                'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
              ),
              v.metadata({ readOnly: false }),
            ),
          }),
          v.description(
            'URLs to other entities or entity collections that have a relationship to the preprint entity.',
          ),
          v.metadata({ readOnly: false }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type identifier of the preprint entity (`preprints`).'),
          v.metadata({ readOnly: false }),
        ),
      }),
      v.metadata({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreprintsPreprintId = os
  .route({
    method: 'GET',
    path: '/preprints/{preprint_id}/',
    tags: ['Preprints'],
    summary: 'Retrieve a preprint',
    description:
      'Retrieves the details of a preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ preprint_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPreprintsPreprintId = os
  .route({
    method: 'PATCH',
    path: '/preprints/{preprint_id}/',
    tags: ['Preprints'],
    summary: 'Update a preprint',
    description:
      'Updates the specified preprint by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
  })
  .input(v.object({ preprint_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreprintsPreprintIdBibliographicContributors = os
  .route({
    method: 'GET',
    path: '/preprints/{preprint_id}/bibliographic_contributors/',
    tags: ['Preprints'],
    summary: 'List all Bibliographic Contributors',
    description:
      'A paginated list of the Preprint\'s Bibliographic Contributors, sorted by their index.\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
  })
  .input(v.object({ preprint_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreprintsPreprintIdCitation = os
  .route({
    method: 'GET',
    path: '/preprints/{preprint_id}/citation/',
    tags: ['Preprints'],
    summary: 'Retrieve citation details',
    description:
      'The citation details for a preprint, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the preprint citation.',
  })
  .input(v.object({ preprint_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreprintsPreprintIdCitationStyleId = os
  .route({
    method: 'GET',
    path: '/preprints/{preprint_id}/citation/{style_id}/',
    tags: ['Preprints'],
    summary: 'Retrieve a styled citation',
    description:
      'The citation for a preprint in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the preprint citation, in the requested style.',
  })
  .input(v.object({ style_id: v.string(), preprint_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreprintsPreprintIdContributors = os
  .route({
    method: 'GET',
    path: '/preprints/{preprint_id}/contributors/',
    tags: ['Preprints'],
    summary: 'List all Contributors for a Preprint',
    description:
      'A paginated list of the Preprint\'s Contributors, sorted by their index.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of Contributors, the user relationship will not be exposed and the Contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
  })
  .input(v.object({ preprint_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPreprintsPreprintIdContributors = os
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
    v.object({
      preprint_id: v.string(),
      attributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bibliographic: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                ),
                v.metadata({ readOnly: false }),
              ),
              index: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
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
            'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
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
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the contributor entity (`contributors`).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreprintsPreprintIdContributorsUserId = os
  .route({
    method: 'GET',
    path: '/preprints/{preprint_id}/contributors/{user_id}/',
    tags: ['Preprints'],
    summary: 'Retrieve a contributor',
    description:
      'Retrieves the details of a contributor on this Preprint.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ preprint_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
