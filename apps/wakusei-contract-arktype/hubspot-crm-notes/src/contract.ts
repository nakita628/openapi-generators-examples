import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  LabelsBetweenObjectPairSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectInputForCreateSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from './components'

export const contract = {
  getCrmObjects202609Notes: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/notes',
      tags: ['Basic'],
      summary: 'List',
      description:
        'Read a page of notes. Control what is returned via the `properties` query param.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        'after?': type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'associations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'propertiesWithHistory?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema),
  postCrmObjects202609Notes: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes',
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a note with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard notes is provided.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema),
  postCrmObjects202609NotesBatchArchive: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/batch/archive',
      tags: ['Batch'],
      summary: 'Archive a batch of notes by ID',
      description:
        'Archive multiple notes by their IDs in a single request. This operation moves the specified notes to the recycling bin, making them inaccessible from regular queries.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchInputSimplePublicObjectIdSchema),
  postCrmObjects202609NotesBatchCreate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/batch/create',
      tags: ['Batch'],
      summary: 'Create a batch of notes',
      description:
        'Create multiple notes in a single request by providing the necessary properties for each note. This operation returns the created notes with their unique identifiers.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609NotesBatchRead: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/batch/read',
      tags: ['Batch'],
      summary: 'Read a batch of notes by internal ID, or unique property values',
      description:
        'Retrieve records by record ID or include the `idProperty` parameter to retrieve records by a custom unique value property. ',
      successDescription: 'successful operation',
    })
    .input(
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idProperty?': type('string').describe(
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects, each containing an ID of an object to be read.',
          ),
        properties: type('string[]').describe(
          'An array of strings specifying the properties to be returned for each object in the response.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'An array of strings specifying the properties to be returned along with their historical values for each object.',
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609NotesBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/batch/update',
      tags: ['Batch'],
      summary: 'Update a batch of notes by internal ID, or unique property values',
      description:
        'Update multiple notes using their internal IDs or unique property values. This operation allows you to modify the properties of several notes in a single request, streamlining the process of managing note data in bulk.',
      successDescription: 'successful operation',
    })
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609NotesBatchUpsert: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/batch/upsert',
      tags: ['Batch'],
      summary: 'Create or update a batch of notes by unique property values',
      description:
        'Create or update records identified by a unique property value as specified by the `idProperty` query param. `idProperty` query param refers to a property whose values are unique for the object.',
      successDescription: 'successful operation',
    })
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema),
  postCrmObjects202609NotesGdprDelete: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/gdpr-delete',
      tags: ['Advanced'],
      summary: 'GDPR Delete',
      description:
        "Permanently delete a contact and all associated content to comply with GDPR regulations. You can use the optional 'idProperty' set to 'email' to identify the contact by their email address. If the email address is not found, it will be added to a blocklist to prevent future use.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(PublicGdprDeleteInputSchema),
  postCrmObjects202609NotesMerge: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/merge',
      tags: ['Advanced'],
      summary: 'Merge objects',
      description:
        'Merge two CRM objects of the same type in your HubSpot account. This operation combines the properties and associations of the specified objects into a single object, identified by the primary object ID.',
      successDescription: 'successful operation',
    })
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema),
  postCrmObjects202609NotesSearch: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/notes/search',
      tags: ['Search'],
      summary: 'Search for notes based on specified criteria.',
      description:
        'Execute a search for notes using filters, sorting options, and other query parameters to refine the results. This endpoint allows for complex queries to locate specific notes within the CRM system.',
      successDescription: 'successful operation',
    })
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema),
  getCrmObjects202609NotesNoteId: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/notes/{noteId}',
      tags: ['Basic'],
      summary: 'Read',
      description:
        'Read an Object identified by `{noteId}`. `{noteId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        noteId: type('string').and(/.+/),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'associations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'idProperty?': type('string'),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'propertiesWithHistory?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema),
  deleteCrmObjects202609NotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/crm/objects/2026-09/notes/{noteId}',
      tags: ['Basic'],
      summary: 'Archive',
      description: 'Move an Object identified by `{noteId}` to the recycling bin.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ noteId: type('string').and(/.+/) })),
  patchCrmObjects202609NotesNoteId: oc
    .route({
      method: 'PATCH',
      path: '/crm/objects/2026-09/notes/{noteId}',
      tags: ['Basic'],
      summary: 'Update',
      description:
        'Perform a partial update of an Object identified by `{noteId}`or optionally a unique property value as specified by the `idProperty` query param. `{noteId}` refers to the internal object ID by default, and the `idProperty` query param refers to a property whose values are unique for the object. Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        noteId: type('string').and(/.+/),
        'idProperty?': type('string'),
        properties: type({ '[string]': 'string' }).describe(
          "An object containing key-value pairs where each key is a property name and the value is a string representing the property's value.",
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
  getCrmObjects202609NotesNoteIdAssociationsToObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/notes/{noteId}/associations/{toObjectType}',
      tags: ['Basic'],
      summary: 'List Associations',
      description:
        'List all associations of an object by object type. This endpoint allows you to retrieve associations for a specific object identified by its type and ID, and the type of object it is associated with. The maximum number of associations returned per call is limited to 500.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        noteId: type('string').and(/.+/),
        toObjectType: type('string'),
        'after?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId: oc
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
      tags: ['Batch'],
      summary: 'Create Association',
      description:
        'Create the default association type between two specified object types in the CRM. This endpoint is used to establish a generic relationship between two objects, identified by their types and IDs, within your HubSpot account.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectId: type('string'),
        fromObjectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: oc
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
      tags: ['Basic'],
      summary: 'Create Association',
      description:
        'Set association labels between two records in the CRM system. This endpoint allows you to define the relationship between two specific objects by their types and IDs, facilitating better data organization and retrieval.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
      }),
    )
    .output(LabelsBetweenObjectPairSchema),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: oc
    .route({
      method: 'DELETE',
      path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete all associations between two records identified by their object types and IDs. This operation is useful when you need to remove any existing relationships between specific objects in your CRM system.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
      }),
    ),
}
