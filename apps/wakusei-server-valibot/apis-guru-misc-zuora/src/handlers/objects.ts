import { os } from '@orpc/server'
import * as v from 'valibot'

export const postObjectsBatchDefaultObject = os
  .route({
    method: 'POST',
    path: '/objects/batch/default/{object}',
    tags: ['Custom Object Records'],
    summary: 'Update or delete custom object records',
    description:
      'Makes a batch update or delete of custom object records.\n## Limitations \n\nThis call has the following limitations:\n* The maximum number of records that you can update by one call is 1,000.\n* The maximum number of records that you can delete by one call is 1,000.\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n      "action": {\n          "type": "update",\n          "records": {\n              "64edb2a5-2796-4e95-9559-846f8636a01b": {\n                  "fieldName__c": null\n            }\n          }\n      }\n  }\n  ```\n',
    successDescription:
      'OK\n\nFor the bacth `delete` action, it indicates the batch records have been successfully deleted.\n\nFor the batch `update` action, it indicates that the batch records have been partially or completely updated.\n\n* If the `allowPartialSuccess` flag is set to `false`, the 200 response indicates that all object records have been successfully updated.\n* If the `allowPartialSuccess` flag is set to `true`, the 200 response indicates that some records might not be succesffully updated and the error information might be contained in the response body.\n',
  })
  .input(v.object({ object: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsDefinitionsDefault = os
  .route({
    method: 'GET',
    path: '/objects/definitions/default',
    tags: ['Custom Object Definitions'],
    summary: 'List custom object definitions',
    description:
      'Get all custom objects definitions for a given tenant. If you want to copy all the existing custom objects from an old tenant to a new tenant, you can call this operation in your old tenant and then use its response directly as the request of the [Create custom object definitions](https://www.zuora.com/developer/api-reference/#operation/POST_CustomObjectDefinitions) call in the new tenant to import all the custom objects from the old tenant.\n',
  })
  .input(v.object({ select: v.optional(v.literal('type')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObjectsDefinitionsDefault = os
  .route({
    method: 'POST',
    path: '/objects/definitions/default',
    tags: ['Custom Object Definitions'],
    summary: 'Create custom object definitions',
    description:
      'You can post custom object definitions with the request body schema described below. \n\nThis operation also allows you to use the [List custom object definitions](https://www.zuora.com/developer/api-reference/#operation/GET_AllCustomObjectDefinitionsInNamespace) response schema as its request schema. If you want to copy all the existing custom objects from an old tenant to a new tenant, you can make a [List custom object definitions](https://www.zuora.com/developer/api-reference/#operation/GET_AllCustomObjectDefinitionsInNamespace) call in your old tenant and then use its response directly as the request of this operation in the new tenant to import all the custom objects from the old tenant.\n\nThe `label` field is the UI label of the custom object. The `object` field contains the API Name of the custom object.\n\n## Limitations \n\nThis custom object definition has the following limitations:\n\n* The maximum number of characters for the Custom Object API Name (`object`) is 64.\n* The maximum number of characters for the Custom Object Label (`label`) is\t64.\n* The maximum number of characters for the Custom Object Description 250.\n* The maximum number of custom fields in an custom object\tis 50.\n* The maximum number of characters for the custom field API name is\t64.\n* The maximum number of characters for the custom field label (`label`) is\t64.\n* The maximum number of characters for the custom field Description\tis 250.\n* The maximum number of picklist options is 250.\n* The default maximum number of characters for the Text field is 512. You can configure the max length up to 4,096 characters when creating or updating the custom object definition via API.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsDefinitionsDefaultObject = os
  .route({
    method: 'GET',
    path: '/objects/definitions/default/{object}',
    tags: ['Custom Object Definitions'],
    summary: 'Retrieve a custom object definition',
    description: 'Retrieves the custom object definition by type for the given tenant.\n',
  })
  .input(v.object({ object: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteObjectsDefinitionsDefaultObject = os
  .route({
    method: 'DELETE',
    path: '/objects/definitions/default/{object}',
    tags: ['Custom Object Definitions'],
    summary: 'Delete a custom object definition',
    description:
      'Deletes the custom object definition for the provided type.\n\n**Note:** A custom object definition can only be deleted if no record of this custom object type exists.\n',
  })
  .input(v.object({ object: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsJobs = os
  .route({
    method: 'GET',
    path: '/objects/jobs',
    tags: ['Custom Object Jobs'],
    summary: 'List all custom object bulk jobs',
    description: 'Lists all custom object bulk jobs submitted by your tenant.\n',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObjectsJobs = os
  .route({
    method: 'POST',
    path: '/objects/jobs',
    tags: ['Custom Object Jobs'],
    summary: 'Submit a custom object bulk job',
    description:
      'Submits a bulk job request for a bulk operation on the specified custom object records. A succcessful call returns a newly created bulk job. The job ID can be used to poll the job status or upload the CSV file if it is a `create` job.\n\n## Limits\nThis custom object bulk jobs have the following limits:\n* The concurrent bulk job limit per tenant is 5. Bulk jobs in `open`, `pending`, or `in_progress` status are counted towards the concurrent bulk job limit.\n* The bulk job execuation order is not guaranteed, which means the bulk job that you submit ealier may be executed later.  \n* Only the users that have the "Delete Custom Objects" permission can create a `delete` bulk job. Only the users that have the "Edit Custom Objects" permission can create a `create` bulk job. See [Platform Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/h_Platform_Roles#Platform_Permissions) for more information.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsJobsId = os
  .route({
    method: 'GET',
    path: '/objects/jobs/{id}',
    tags: ['Custom Object Jobs'],
    summary: 'Retrieve a custom object bulk job',
    description:
      'Retrieves the custom object bulk job details by job ID.\n\nOnly the users that have the "View Custom Objects" permission can retrieve custom object bulk jobs. See [Platform Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/h_Platform_Roles#Platform_Permissions) for more information.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsJobsIdErrors = os
  .route({
    method: 'GET',
    path: '/objects/jobs/{id}/errors',
    tags: ['Custom Object Jobs'],
    summary: 'List all errors for a custom object bulk job',
    description: 'Lists all errors for a custom object bulk job.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObjectsJobsIdFiles = os
  .route({
    method: 'POST',
    path: '/objects/jobs/{id}/files',
    tags: ['Custom Object Jobs'],
    summary: 'Upload a file for a custom object bulk job',
    description:
      'Uploads a file to a create custom object bulk job. Only one file is allowed per job. The job must be in `pending` status when you upload the file to it. The job will start creating records once the upload is finished.\n\nOnly the users that have the "Edit Custom Objects" permission can upload files to custom object bulk jobs. See [Platform Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/h_Platform_Roles#Platform_Permissions) for more information.\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObjectsMigrations = os
  .route({
    method: 'POST',
    path: '/objects/migrations',
    tags: ['Custom Object Definitions'],
    summary: 'Update a custom object definition',
    description:
      'Updates a custom object definition by posting migration resource to initiate the migration of definitions.\n\n## Limitations \n\nUpdating custom field definition has the following limitations:\n\n* You can only have one action per update request.\n* You cannot delete fields from custom objects that contain records.\n* You can only add required fields to custom objects with no records.\n* You can change optional fields to required only on the custom objects with no records. \n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsRecordsDefaultObject = os
  .route({
    method: 'GET',
    path: '/objects/records/default/{object}',
    tags: ['Custom Object Records'],
    summary: 'List records for a custom object',
    description:
      'Lists all object records of the given type. You can also use the `q` query parameter to filter the output records.\n\n## Limitations \n\nThis call has the following limitations:\n* When a record is created, there will be a delay before it is available for search. For example, if you create 5 records and perform a query that these 5 records satisfy the query conditions, there will be a delay between when the 5 records are created, and when all the 5 records can be returned in the query result.\n',
  })
  .input(
    v.object({
      object: v.string(),
      q: v.optional(v.string()),
      ids: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObjectsRecordsDefaultObject = os
  .route({
    method: 'POST',
    path: '/objects/records/default/{object}',
    tags: ['Custom Object Records'],
    summary: 'Create custom object records',
    description:
      'Creates custom object records with the given type. \n\nUpon creating records of a custom object type, the 200 response contains a list of records that have been successfully processed and stored.\n\n\n## Limitations \n\nThis call has the following limitations:\n* The maximum number of records that you can create by one call is 1,000.\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n    "records": [\n      {\n        "fieldName__c": null\n      }\n    ]\n  }\n  ```\n',
    successDescription:
      'OK\n\nThe 200 response indicates that the records have been partially or completely created.\n\n* If the `allowPartialSuccess` flag is set to `false`, the 200 response indicates that all object records have been successfully created.\n* If the `allowPartialSuccess` flag is set to `true`, the 200 response indicates that some records might not be succesffully created and the error information might be contained in the response body.\n',
  })
  .input(v.object({ object: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObjectsRecordsDefaultObjectId = os
  .route({
    method: 'GET',
    path: '/objects/records/default/{object}/{id}',
    tags: ['Custom Object Records'],
    summary: 'Retrieve a custom object record',
    description: 'Retrieves a record of a given type by ID.\n',
  })
  .input(
    v.object({
      object: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putObjectsRecordsDefaultObjectId = os
  .route({
    method: 'PUT',
    path: '/objects/records/default/{object}/{id}',
    tags: ['Custom Object Records'],
    summary: 'Update a custom object record',
    description:
      'Updates a record of the given type and ID.\n\n## Limitations \n\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n    "records": [\n      {\n        "fieldName__c": null\n      }\n    ]\n  }\n  ```\n',
  })
  .input(
    v.object({
      object: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteObjectsRecordsDefaultObjectId = os
  .route({
    method: 'DELETE',
    path: '/objects/records/default/{object}/{id}',
    tags: ['Custom Object Records'],
    summary: 'Delete a custom object record',
    description:
      'Deletes a custom object record of the given type and ID.\n\nNote that 200 response will be returned under either of the following conditions:\n* The record is identified and successfully deleted\n* The record could not be found\n\nNote that the record is deleted immediately and, therefore, will not be retained upon successful deletion.\n',
  })
  .input(
    v.object({
      object: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchObjectsRecordsDefaultObjectId = os
  .route({
    method: 'PATCH',
    path: '/objects/records/default/{object}/{id}',
    tags: ['Custom Object Records'],
    summary: 'Partially update a custom object record',
    description:
      'Updates one or many fields of a custom object record. Patch update uses JSON Merge Patch as specified in [RFC 7386](https://tools.ietf.org/html/rfc7386).\n\n## Limitations \n\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n    "records": [\n      {\n        "fieldName__c": null\n      }\n    ]\n  }\n  ```\n',
  })
  .input(
    v.object({
      object: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
