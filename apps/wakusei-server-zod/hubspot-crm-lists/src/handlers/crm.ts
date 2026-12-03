import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiCollectionResponseJoinTimeAndRecordIdSchema,
  ApiCollectionResponseRecordListMembershipSchema,
  BatchInputRecordIdInputSchema,
  BatchResponseRecordIdWithMembershipsSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListFetchResponseSchema,
  ListFolderCreateRequestSchema,
  ListFolderCreateResponseSchema,
  ListFolderFetchResponseSchema,
  ListMoveRequestSchema,
  ListSearchRequestSchema,
  ListSearchResponseSchema,
  ListSizeAndEditHistoryResponseSchema,
  ListUpdateResponseSchema,
  ListsByIdResponseSchema,
  MembershipsUpdateResponseSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicBatchMigrationMappingSchema,
  PublicListConversionResponseSchema,
  PublicMigrationMappingSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

export const getCrmLists202609 = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Retrieve a list of CRM lists in your HubSpot account. This endpoint allows you to filter the lists by their IDs and optionally include filters applied to the lists. It is useful for managing and organizing your CRM data by accessing specific lists.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      includeFilters: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      listIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListsByIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmLists202609 = os
  .route({
    method: 'POST',
    path: '/crm/lists/2026-09',
    tags: ['Basic'],
    summary: 'Create List',
    description:
      'Create a new list in your HubSpot account using the specified parameters. This endpoint allows you to define the properties and criteria for the list, which can be used for organizing and managing contacts or other CRM objects.',
    successDescription: 'successful operation',
  })
  .input(ListCreateRequestSchema)
  .output(ListCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609Folders = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/folders',
    tags: ['Basic'],
    summary: 'List folders',
    description:
      'Retrieve a list of folders within the CRM lists. This endpoint can be used to navigate through the folder structure by specifying a folder ID. It is useful for organizing and managing lists within folders.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      folderId: z
        .string()
        .default('0')
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListFolderFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmLists202609Folders = os
  .route({
    method: 'POST',
    path: '/crm/lists/2026-09/folders',
    tags: ['Basic'],
    summary: 'Create Folder',
    description:
      'Create a new folder within the CRM lists in your HubSpot account. This operation allows you to organize your lists into folders for better management and accessibility.',
    successDescription: 'successful operation',
  })
  .input(ListFolderCreateRequestSchema)
  .output(ListFolderCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609FoldersMoveList = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/folders/move-list',
    tags: ['Basic'],
    summary: 'Move List',
    description:
      'Move a list to a different folder within your HubSpot account. This operation requires specifying the list and the target folder. It is useful for organizing lists into different categories or structures.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(ListMoveRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmLists202609FoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/crm/lists/2026-09/folders/{folderId}',
    tags: ['Basic'],
    summary: 'Delete folder',
    description:
      "Delete a specific folder within the CRM lists by providing the folder's unique identifier. This operation is useful for removing folders that are no longer needed or to clean up the folder structure within your CRM lists.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ folderId: z.string().meta({ examples: [null] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609FoldersFolderIdMoveNewParentFolderId = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/folders/{folderId}/move/{newParentFolderId}',
    tags: ['Basic'],
    summary: 'Move Folder',
    description:
      'Move a folder to a new parent folder within the CRM lists. This operation is useful for reorganizing your folder structure by changing the parent folder of a specified folder.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      folderId: z.string().meta({ examples: [null] }),
      newParentFolderId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(ListFolderFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609FoldersFolderIdRename = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/folders/{folderId}/rename',
    tags: ['Basic'],
    summary: 'Rename folder',
    description:
      "Rename an existing folder in the CRM lists by specifying the folder's ID and the new desired name. This can be useful for organizing and updating folder structures within your account.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      folderId: z.string().meta({ examples: [null] }),
      newFolderName: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListFolderFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609Idmapping = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/idmapping',
    tags: ['Basic'],
    summary: 'Retrieve ID Mapping',
    description:
      'Retrieve the mapping of legacy list IDs to their current IDs in the HubSpot system. This endpoint is useful for migrating or updating systems that rely on legacy list identifiers.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      legacyListId: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicMigrationMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmLists202609Idmapping = os
  .route({
    method: 'POST',
    path: '/crm/lists/2026-09/idmapping',
    tags: ['Basic'],
    summary: 'Map IDs',
    description:
      'Map legacy list IDs to their corresponding new IDs in the HubSpot system. This endpoint is useful for migrating data from older systems to the current HubSpot structure, ensuring that all list references are updated correctly.',
    successDescription: 'successful operation',
  })
  .input(z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
  .output(PublicBatchMigrationMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609ObjectTypeIdObjectTypeIdNameListName = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/object-type-id/{objectTypeId}/name/{listName}',
    tags: ['Basic'],
    summary: 'Retrieve List',
    description:
      'Retrieve a specific list by its name and object type ID in your HubSpot account. This endpoint allows you to access the details of a list, which can be useful for managing and analyzing your CRM data. You can also choose to include filters in the response.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listName: z.string().meta({ examples: [null] }),
      objectTypeId: z.string().meta({ examples: [null] }),
      includeFilters: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmLists202609RecordsMembershipsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/lists/2026-09/records/memberships/batch/read',
    tags: ['Batch'],
    summary: 'Batch read memberships',
    description:
      'Retrieve batch membership information for records within specified lists. This endpoint is useful for obtaining membership details in bulk, allowing for efficient data retrieval when dealing with multiple records.',
    successDescription: 'successful operation',
  })
  .input(BatchInputRecordIdInputSchema)
  .output(BatchResponseRecordIdWithMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609RecordsObjectTypeIdRecordIdMemberships = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/records/{objectTypeId}/{recordId}/memberships',
    tags: ['Basic'],
    summary: 'Retrieve memberships',
    description:
      'Retrieve the list memberships for a specific record within a specified object type. This endpoint is useful for understanding which lists a particular record is a member of, based on the object type and record ID provided.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      objectTypeId: z.string().meta({ examples: [null] }),
      recordId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(ApiCollectionResponseRecordListMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmLists202609Search = os
  .route({
    method: 'POST',
    path: '/crm/lists/2026-09/search',
    tags: ['Search'],
    summary: 'Search Lists',
    description:
      'Search for lists within your HubSpot account using various criteria. This endpoint allows you to filter and retrieve lists based on specific search parameters, making it easier to manage and organize your lists effectively.',
    successDescription: 'successful operation',
  })
  .input(ListSearchRequestSchema)
  .output(ListSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609ListId = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/{listId}',
    tags: ['Basic'],
    summary: 'Retrieve list',
    description:
      "Retrieve details of a specific list in your HubSpot account using the list's unique identifier. This endpoint allows you to optionally include filters associated with the list in the response.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      includeFilters: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmLists202609ListId = os
  .route({
    method: 'DELETE',
    path: '/crm/lists/2026-09/{listId}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      'Delete a specific list in your HubSpot account using its unique identifier. This operation will permanently remove the list and its associated data, ensuring it is no longer accessible.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609ListIdMemberships = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/{listId}/memberships',
    tags: ['Basic'],
    summary: 'List memberships',
    description:
      'Retrieve the memberships of a specific list in your HubSpot account. This endpoint allows you to paginate through the list memberships using cursor-based pagination. It is useful for obtaining detailed membership information for a given list.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      before: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmLists202609ListIdMemberships = os
  .route({
    method: 'DELETE',
    path: '/crm/lists/2026-09/{listId}/memberships',
    tags: ['Basic'],
    summary: 'Delete memberships',
    description:
      'Delete all memberships associated with a specific list in your HubSpot account. This operation is useful when you need to remove all members from a list, effectively clearing its membership data.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdMembershipsAdd = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/memberships/add',
    tags: ['Basic'],
    summary: 'Add memberships',
    description:
      'Add memberships to a specified list in your HubSpot account. This endpoint allows you to add multiple memberships to a list identified by the listId. It is useful for managing list memberships in bulk, ensuring that the specified records are included in the list.',
    successDescription: 'successful operation',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .output(MembershipsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdMembershipsAddAndRemove = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/memberships/add-and-remove',
    tags: ['Basic'],
    summary: 'Update memberships',
    description:
      'Update the memberships of a list by adding and removing members in a single operation. This endpoint allows you to efficiently manage list memberships by specifying which members to add and which to remove in one request.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      recordIdsToAdd: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the unique identifiers of records to be added to the list.',
          examples: [null],
        }),
      recordIdsToRemove: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the unique identifiers of records to be removed from the list.',
          examples: [null],
        }),
    }),
  )
  .output(MembershipsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdMembershipsAddFromSourceListId = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/memberships/add-from/{sourceListId}',
    tags: ['Basic'],
    summary: 'Add memberships',
    description:
      'Add memberships to a specified list from another source list. This operation is useful for consolidating list memberships by transferring members from one list to another. The endpoint does not return any content upon successful execution.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      sourceListId: z.string().meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609ListIdMembershipsJoinOrder = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/{listId}/memberships/join-order',
    tags: ['Basic'],
    summary: 'Retrieve join order',
    description:
      'Retrieve the join order of memberships for a specific list in your HubSpot account. This endpoint allows you to view the order in which records joined the list, which can be useful for tracking membership changes over time.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      before: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdMembershipsRemove = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/memberships/remove',
    tags: ['Basic'],
    summary: 'Remove memberships',
    description:
      'Remove memberships from a specific list in your HubSpot account. This operation is useful for managing list memberships by removing specified records from the list. The request requires a list of record IDs to be removed from the specified list.',
    successDescription: 'successful operation',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .output(MembershipsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdRestore = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/restore',
    tags: ['Basic'],
    summary: 'Restore',
    description:
      'Restore a previously deleted list in your HubSpot account. This operation allows you to recover lists that have been removed, ensuring that any associated data or configurations are reinstated. This can be useful for retrieving lists that were mistakenly deleted or are needed again for ongoing operations.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609ListIdScheduleConversion = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/{listId}/schedule-conversion',
    tags: ['Basic'],
    summary: 'Retrieve',
    description:
      'Retrieve the scheduled conversion details for a specific list in your HubSpot account. This endpoint provides information about any scheduled conversions for the specified list, allowing you to manage and track list conversions effectively.',
    successDescription: 'successful operation',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .output(PublicListConversionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdScheduleConversion = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/schedule-conversion',
    tags: ['Basic'],
    summary: 'Schedule Conversion',
    description:
      'Schedule a conversion for a specific list in your HubSpot account. This operation allows you to set a conversion time for the list identified by the listId. Use this endpoint to manage the conversion schedule of your lists effectively.',
    successDescription: 'successful operation',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .output(PublicListConversionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmLists202609ListIdScheduleConversion = os
  .route({
    method: 'DELETE',
    path: '/crm/lists/2026-09/{listId}/schedule-conversion',
    tags: ['Basic'],
    summary: 'Delete schedule conversion',
    description:
      'Delete a scheduled conversion for a specific list in your HubSpot account. This operation is useful when you need to cancel a previously scheduled conversion for a list identified by its listId.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ listId: z.string().meta({ examples: [null] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLists202609ListIdSizeAndEditsHistoryBetween = os
  .route({
    method: 'GET',
    path: '/crm/lists/2026-09/{listId}/size-and-edits-history/between',
    tags: ['Basic'],
    summary: 'Retrieve history',
    description:
      'Retrieve the size and edits history of a specific list within a defined date range. This endpoint is useful for tracking changes and understanding the evolution of list size over time.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      endDate: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      startDate: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListSizeAndEditHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdUpdateListFilters = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/update-list-filters',
    tags: ['Basic'],
    summary: 'Update list filters',
    description:
      'Update the filters for a specific list in your HubSpot account. This operation allows you to modify the criteria used to include objects in the list. You can also specify whether objects should be enrolled in workflows based on the updated filters.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      enrollObjectsInWorkflows: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      filterBranch: z
        .xor([
          PublicOrFilterBranchSchema,
          PublicAndFilterBranchSchema,
          PublicNotAllFilterBranchSchema,
          PublicNotAnyFilterBranchSchema,
          PublicRestrictedFilterBranchSchema,
          PublicUnifiedEventsFilterBranchSchema,
          PublicAssociationFilterBranchSchema,
        ])
        .meta({
          description:
            'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
          examples: [null],
        }),
    }),
  )
  .output(ListUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmLists202609ListIdUpdateListName = os
  .route({
    method: 'PUT',
    path: '/crm/lists/2026-09/{listId}/update-list-name',
    tags: ['Basic'],
    summary: 'Update list name',
    description:
      "Update the name of a specific list in your HubSpot account. This endpoint allows you to change the list's name by specifying the new name as a query parameter. It is useful for keeping your lists organized and up-to-date with relevant titles.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      listId: z.string().meta({ examples: [null] }),
      includeFilters: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      listName: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ListUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
