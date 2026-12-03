import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  PublicAssociationsForObjectSchema,
  SimplePublicObjectBatchInputForCreateSchema,
  SimplePublicObjectBatchInputSchema,
  SimplePublicObjectBatchInputUpsertSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from './components'

export const contract = {
  getCrmObjects202609ObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}',
      tags: ['Basic'],
      summary: 'List',
      description:
        'Read a page of appointments. Control what is returned via the `properties` query param.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        associations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ examples: [null], default: 10 }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema),
  postCrmObjects202609ObjectType: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}',
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a appointment with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard appointments is provided.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        associations: v.pipe(
          v.array(PublicAssociationsForObjectSchema),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('Key-value pairs for setting properties for the new object.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchArchive: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/archive',
      tags: ['Batch'],
      summary: 'Archive a batch of appointments by ID',
      description: 'Batch delete appointments with a single request.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(v.array(SimplePublicObjectIdSchema), v.metadata({ examples: [null] })),
      }),
    ),
  postCrmObjects202609ObjectTypeBatchCreate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/create',
      tags: ['Batch'],
      summary: 'Create a batch of appointments',
      description: 'Create multiple appointments in a single request.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(SimplePublicObjectBatchInputForCreateSchema),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchRead: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/read',
      tags: ['Batch'],
      summary: 'Read a batch of appointments by internal ID, or unique property values',
      description:
        'Retrieve records by record ID or include the `idProperty` parameter to retrieve records by a custom unique value property. ',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputs: v.pipe(v.array(SimplePublicObjectIdSchema), v.metadata({ examples: [null] })),
        properties: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('Key-value pairs for setting properties for the new object.'),
          v.metadata({ examples: [null] }),
        ),
        propertiesWithHistory: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'Key-value pairs for setting properties for the new object and their histories.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/update',
      tags: ['Batch'],
      summary: 'Update a batch of appointments by internal ID, or unique property values',
      description: 'Batch update multiple appointments with a single request.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(SimplePublicObjectBatchInputSchema),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchUpsert: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/upsert',
      tags: ['Batch'],
      summary: 'Create or update a batch of appointments by unique property values',
      description:
        'Create or update records identified by a unique property value as specified by the `idProperty` query param. `idProperty` query param refers to a property whose values are unique for the object.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(SimplePublicObjectBatchInputUpsertSchema),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicUpsertObjectSchema),
  postCrmObjects202609ObjectTypeMerge: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/merge',
      tags: ['Advanced'],
      summary: 'Merge two appointments',
      description:
        'Merge two appointment records. [Learn more about merging records](https://knowledge.hubspot.com/records/restore-deleted-activity-in-a-record).',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectIdToMerge: v.pipe(
          v.string(),
          v.description('The object ID to merge with the primary object.'),
          v.metadata({ examples: [null] }),
        ),
        primaryObjectId: v.pipe(
          v.string(),
          v.description('The object ID of the primary object to merge.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeSearch: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/search',
      tags: ['Search'],
      summary: 'Search for appointments',
      description:
        'Search for appointments by filtering on properties, searching through associations, and sorting results. Learn more about [CRM search](https://developers.hubspot.com/docs/guides/api/crm/search#make-a-search-request).',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.pipe(
          v.string(),
          v.description('A paging cursor token for retrieving subsequent pages.'),
          v.metadata({ examples: [null] }),
        ),
        filterGroups: v.pipe(
          v.array(FilterGroupSchema),
          v.description('Up to 6 groups of filters defining additional query criteria.'),
          v.metadata({ examples: [null] }),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The maximum results to return, up to 200 objects.'),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('A list of property names to include in the response.'),
          v.metadata({ examples: [null] }),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description('The search query string, up to 3000 characters.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        sorts: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('Specifies sorting order based on object properties.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema),
  getCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Read',
      description:
        'Read an Object identified by `{appointmentId}`. `{appointmentId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        associations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema),
  deleteCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'DELETE',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Archive',
      description: 'Move an Object identified by `{appointmentId}` to the recycling bin.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
  patchCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'PATCH',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Update',
      description:
        'Perform a partial update of an Object identified by `{appointmentId}`or optionally a unique property value as specified by the `idProperty` query param. `{appointmentId}` refers to the internal object ID by default, and the `idProperty` query param refers to a property whose values are unique for the object. Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('Key value pairs representing the properties of the object.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
}
