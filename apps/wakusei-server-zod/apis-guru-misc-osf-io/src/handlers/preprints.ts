import { os } from '@orpc/server'
import * as z from 'zod'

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
              .meta({ description: 'A link to the detail page for the preprint.', readOnly: true })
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
                description: 'A relationship to the license that has been applied to the preprint.',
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
  .input(z.object({ preprint_id: z.string() }))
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
  .input(z.object({ preprint_id: z.string() }))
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
  .input(z.object({ preprint_id: z.string() }))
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
  .input(z.object({ preprint_id: z.string() }))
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
  .input(z.object({ style_id: z.string(), preprint_id: z.string() }))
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
  .input(z.object({ preprint_id: z.string() }))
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
              description: "The permission level of the contributor. The default value is 'write'.",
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
  .input(z.object({ preprint_id: z.string(), user_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
