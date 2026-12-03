import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDraftRegistrations = os
  .route({
    method: 'GET',
    path: '/draft_registrations/',
    tags: ['Draft Registrations'],
    summary: 'Retrieve a list of Draft Registrations',
    description:
      'Retrieve a list of all currently available Draft Registrations for that user.\n#### Permissions\nOnly Draft Registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDraftRegistrations = os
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
    type({
      attributes: type({
        'category?': type('string').describe('The category of the Draft Registration.'),
        'current_user_permissions?': type('string[]').describe(
          'The current users permission level for the Draft Registration.',
        ),
        'datetime_initiated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
        ),
        'datetime_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
        ),
        'description?': type('string').describe('The description of the Draft Registration.'),
        'has_project?': type('boolean').describe(
          'This indicates whether a Draft Registration was branched from a project.',
        ),
        'node_license?': type({
          'copyright_holders?': type(
            type('string').describe('A copyright holders for the license.'),
          )
            .array()
            .describe('A list of names of copyright holders for the license.'),
          'year?': type('number.integer').describe('The year the copyright was made.'),
        }),
        'registration_metadata?': type({}).describe(
          'This is a legacy format for `registration_responses`.',
        ),
        'registration_responses?': type({}).describe(
          'A dictionary of question IDs and responses from the registration schema.',
        ),
        'tags?': type('string[]').describe('The searchable tags of the Draft Registration.'),
        'title?': type('string').describe('The title of the Draft Registration.'),
      }).describe('The properties of the Draft Registration entity.'),
      id: type('string').describe('The unique identifier of the draft registration entity.'),
      links: type({
        html: type('string.url').describe("A link to the draft registration's page on the OSF."),
      }).describe('URLs to alternative representations of the draft registration entity.'),
      relationships: type({
        'branched_from?': type('string').describe(
          'A link to the node that this draft registration was created from.',
        ),
        'initiator?': type('string').describe(
          'A link to the user who initiated the draft registration.',
        ),
        'registration_schema?': type('string').describe(
          'A link to the detailed registration schema that this draft conforms to.',
        ),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
      ),
      type: type('string').describe(
        'The type identifier of the draft registration entity (`draft_registrations`).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftRegistrationsDraftId = os
  .route({
    method: 'GET',
    path: '/draft_registrations/{draft_id}/',
    tags: ['Draft Registrations'],
    summary: 'Retrieve a Draft Registration',
    description:
      "Retrieve the details of a given Draft Registration\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nIf you based your Draft Registration on a Project, your original Project remains editable but will now have the Draft Registration linked to it.\n#### Permissions\nOnly draft registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(type({ draft_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDraftRegistrationsDraftId = os
  .route({
    method: 'DELETE',
    path: '/draft_registrations/{draft_id}/',
    tags: ['Draft Registrations'],
    summary: 'Delete a draft registration',
    description:
      'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly draft registration contributors with ADMIN permissions may delete draft registrations\n#### Returns\nIf the request is successful, no content is returned.\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
    successStatus: 204,
  })
  .input(type({ draft_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDraftRegistrationsDraftId = os
  .route({
    method: 'PATCH',
    path: '/draft_registrations/{draft_id}/',
    tags: ['Draft Registrations'],
    summary: 'Update a Draft Registration',
    description:
      "Updates a Draft Registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged. Note this will not register or change the machine state of a Draft Registration, it can only edit the Draft Registration's attributes prior to its registration.\n#### Permissions\nOnly draft registration contributors may view draft registrations and only draft registration contributors with WRITE or ADMIN permissions may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(type({ draft_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftRegistrationsDraftIdContributors = os
  .route({
    method: 'GET',
    path: '/draft_registrations/{draft_id}/contributors/',
    tags: ['Draft Registrations'],
    summary: 'Retreive a list Contributors from a Draft Registration',
    description:
      'Retrieves the details of all given Contributors for a Draft Registration.\nContributors are users who can make changes to the Draft Registration.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
    successDescription: 'Success',
  })
  .input(type({ draft_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDraftRegistrationsDraftIdContributors = os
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
    type({
      draft_id: type('string'),
      'attributes?': type({
        'bibliographic?': type('boolean').describe(
          'Whether or not the contributor will be included in citations for the node. The default value is true.',
        ),
        'index?': type('number.integer').describe(
          'The position of this contributor in the list of project contributors and in project citations.',
        ),
        'permission?': type("'read' | 'write' | 'admin'").describe(
          "The permission level of the contributor. The default value is 'write'.",
        ),
        'unregistered_contributor?': type('string').describe(
          'The assigned name of the contributor if the contributor has not yet claimed their account.',
        ),
      }).describe('The properties of the contributor entity.'),
      'id?': type('string').describe(
        'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
      ),
      'links?': type({
        'self?': type('string.url').describe(
          'A link to the the canonical API endpoint for the contributor.',
        ),
      }).describe('URLs to alternative representations of the contributor entity.'),
      relationships: type({
        node: type('string').describe(
          'A relationship to the node that was created for the preprint, or from which the preprint was created.',
        ),
        user: type('string').describe(
          "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
        ),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the contributor entity.',
      ),
      type: type('string').describe(
        'The type identifier of the contributor entity (`contributors`).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftRegistrationsDraftIdContributorsUserId = os
  .route({
    method: 'GET',
    path: '/draft_registrations/{draft_id}/contributors/{user_id}/',
    tags: ['Draft Registrations'],
    summary: 'Retreive a Contributor from a Draft Registration',
    description:
      'Retrieves the details of a given contributor.\n\nContributors are users who can view or edit to the Draft Registrations.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
    successDescription: 'Success',
  })
  .input(type({ draft_id: type('string'), user_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftRegistrationsDraftIdInstitutions = os
  .route({
    method: 'GET',
    path: '/draft_registrations/{draft_id}/institutions/',
    tags: ['Draft Registrations'],
    summary: 'Retrieve Institutions afilliated with a Draft Registration',
    description:
      'Once a properly authenticated user has marked their registration as affiliated with an institution, that institution and any others added will appear in this list.',
  })
  .input(type({ draft_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftRegistrationsDraftIdSubjects = os
  .route({
    method: 'GET',
    path: '/draft_registrations/{draft_id}/subjects/',
    tags: ['Draft Registrations'],
    summary: 'Retrieve Subjects associated with a Draft Registration',
    description:
      'This retrieves a list of subjects associated with a Draft Registration. Subjects are formatted here in a flat paginated list, but are hierarchical and nested by specificity of subject matter.',
  })
  .input(type({ draft_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
