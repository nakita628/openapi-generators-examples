import { oc } from '@orpc/contract'
import * as z from 'zod'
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
  getCrmObjects202609Companies: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/companies',
      tags: ['Basic'],
      summary: 'Retrieve companies',
      description:
        'Retrieve all companies, using query parameters to control the information that gets returned.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema),
  postCrmObjects202609Companies: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies',
      tags: ['Basic'],
      summary: 'Create a company',
      description:
        'Create a single company. Include a `properties` object to define [property values](https://developers.hubspot.com/docs/guides/api/crm/properties) for the company, along with an `associations` array to define [associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4) with other CRM records.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema),
  postCrmObjects202609CompaniesBatchArchive: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/batch/archive',
      tags: ['Batch'],
      summary: 'Archive a batch of companies',
      description:
        'Delete a batch of companies by ID. Deleted companies can be restored within 90 days of deletion. Learn more about [restoring records](https://knowledge.hubspot.com/records/restore-deleted-records).',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchInputSimplePublicObjectIdSchema),
  postCrmObjects202609CompaniesBatchCreate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/batch/create',
      tags: ['Batch'],
      summary: 'Create a batch of companies',
      description:
        'Create a batch of companies. The `inputs` array can contain a `properties` object to define property values for each company, along with an `associations` array to define [associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4) with other CRM records.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609CompaniesBatchRead: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/batch/read',
      tags: ['Batch'],
      summary: 'Retrieve a batch of companies',
      description:
        'Retrieve a batch of companies by ID (`companyId`) or by a unique property (`idProperty`). You can specify what is returned using the `properties` query parameter.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .string()
          .meta({
            description:
              'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
            examples: [null],
          })
          .exactOptional(),
        inputs: z
          .array(SimplePublicObjectIdSchema)
          .meta({
            description:
              'An array of SimplePublicObjectId objects, each containing an ID that specifies which CRM objects to read in the batch operation.',
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the properties to be returned for each object in the batch read operation.',
            examples: [null],
          }),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the properties to be returned along with their history of previous values for each object in the batch read operation.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609CompaniesBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/batch/update',
      tags: ['Batch'],
      summary: 'Update a batch of companies',
      description: 'Update a batch of companies by ID.',
      successDescription: 'successful operation',
    })
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609CompaniesBatchUpsert: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/batch/upsert',
      tags: ['Batch'],
      summary: 'Create or update a batch of companies by unique property values',
      description:
        'Create or update companies identified by a unique property value as specified by the `idProperty` query parameter. `idProperty` query param refers to a property whose values are unique for the object.',
      successDescription: 'successful operation',
    })
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema),
  postCrmObjects202609CompaniesGdprDelete: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/gdpr-delete',
      tags: ['Advanced'],
      summary: 'GDPR Delete',
      description:
        "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to specify an optional 'idProperty' set to 'email' to identify the contact by email address. If the email address is not found, it will be added to a blocklist to prevent future use.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(PublicGdprDeleteInputSchema),
  postCrmObjects202609CompaniesMerge: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/merge',
      tags: ['Advanced'],
      summary: 'Merge two companies',
      description:
        'Merge two company records. Learn more about [merging records](https://knowledge.hubspot.com/records/merge-records).',
      successDescription: 'successful operation',
    })
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema),
  postCrmObjects202609CompaniesSearch: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/companies/search',
      tags: ['Search'],
      summary: 'Search for companies',
      description:
        'Search for companies by filtering on properties, searching through associations, and sorting results. Learn more about [CRM search](https://developers.hubspot.com/docs/guides/api/crm/search#make-a-search-request).',
      successDescription: 'successful operation',
    })
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema),
  getCrmObjects202609CompaniesCompanyId: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/companies/{companyId}',
      tags: ['Basic'],
      summary: 'Retrieve a company',
      description:
        'Retrieve a company by its ID (`companyId`) or by a unique property (`idProperty`). You can specify what is returned using the `properties` query parameter.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        companyId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema),
  deleteCrmObjects202609CompaniesCompanyId: oc
    .route({
      method: 'DELETE',
      path: '/crm/objects/2026-09/companies/{companyId}',
      tags: ['Basic'],
      summary: 'Archive a company',
      description:
        'Delete a company by ID. Deleted companies can be restored within 90 days of deletion. Learn more about [restoring records](https://knowledge.hubspot.com/records/restore-deleted-records).',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        companyId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
  patchCrmObjects202609CompaniesCompanyId: oc
    .route({
      method: 'PATCH',
      path: '/crm/objects/2026-09/companies/{companyId}',
      tags: ['Basic'],
      summary: 'Update a company',
      description:
        'Update a company by ID (`companyId`) or unique property value (`idProperty`). Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        companyId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({ description: 'The company property values to set.', examples: [null] }),
      }),
    )
    .output(SimplePublicObjectSchema),
  getCrmObjects202609CompaniesCompanyIdAssociationsToObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/companies/{companyId}/associations/{toObjectType}',
      tags: ['Basic'],
      summary: 'List associations',
      description:
        'List all associations of a specified object by its type. This endpoint allows you to retrieve associations for a given object, identified by `objectType` and `objectId`, with another object type specified by `toObjectType`. The maximum number of associations that can be retrieved per call is 500.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        companyId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(500)
          .meta({ examples: [null] })
          .exactOptional(),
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
        'Create the default association type between two specified object types in HubSpot CRM. This endpoint establishes a generic link between the objects, which can be useful for organizing and managing related data within the CRM system.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        fromObjectId: z.string().meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: oc
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Set association labels between two records in the CRM. This endpoint allows you to define how two specific objects are related by specifying association labels. It is useful for organizing and managing relationships between different CRM objects.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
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
        'Deletes all associations between two specified records in the CRM. This operation is useful for removing links between objects when they are no longer relevant or needed.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
}
