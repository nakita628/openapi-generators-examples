import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionResponsePublicCrmObjectTagNoPagingSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicCrmObjectTagSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

export const getCrmObjectTags202609ObjectTypeId = os
  .route({
    method: 'GET',
    path: '/crm/object-tags/2026-09/{objectTypeId}',
    tags: ['Basic'],
    summary: 'Retrieve tags',
    description:
      'Retrieve CRM object tags for a specified object type in your HubSpot account. This endpoint allows you to access tags associated with a particular object type, which can be useful for categorizing and managing CRM data effectively.',
    successDescription: 'successful operation',
  })
  .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(CollectionResponsePublicCrmObjectTagNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjectTags202609ObjectTypeId = os
  .route({
    method: 'POST',
    path: '/crm/object-tags/2026-09/{objectTypeId}',
    tags: ['Basic'],
    summary: 'Create tag',
    description:
      'Create a new CRM object tag for a specified object type in your HubSpot account. This endpoint allows you to define properties such as name, color, and filter criteria for the tag. It is useful for categorizing and organizing CRM objects based on custom criteria.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      color: v.pipe(
        v.string(),
        v.description('The color associated with the CRM object tag. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional information about the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order in which the tag should be displayed.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranch: v.pipe(
        v.union([
          PublicOrFilterBranchSchema,
          PublicAndFilterBranchSchema,
          PublicNotAllFilterBranchSchema,
          PublicNotAnyFilterBranchSchema,
          PublicRestrictedFilterBranchSchema,
          PublicUnifiedEventsFilterBranchSchema,
          PublicAssociationFilterBranchSchema,
        ]),
        v.description(
          'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterPipelineIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the pipelines to which the tag applies.',
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the CRM object tag. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicCrmObjectTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjectTags202609ObjectTypeIdTagId = os
  .route({
    method: 'GET',
    path: '/crm/object-tags/2026-09/{objectTypeId}/{tagId}',
    tags: ['Basic'],
    summary: 'Retrieve Tag',
    description:
      'Retrieve a specific CRM object tag using its unique identifiers. This endpoint is useful for obtaining details about a particular tag associated with a CRM object type, which can help in managing or analyzing tagged data within your HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicCrmObjectTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmObjectTags202609ObjectTypeIdTagId = os
  .route({
    method: 'PUT',
    path: '/crm/object-tags/2026-09/{objectTypeId}/{tagId}',
    tags: ['Basic'],
    summary: 'Update tag (Replace)',
    description:
      'Update an existing CRM object tag in your HubSpot account. This operation allows you to modify the properties of a tag identified by its objectTypeId and tagId. Use this endpoint to change tag details such as name, color, and associated filters.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      color: v.pipe(
        v.string(),
        v.description('A string specifying the color associated with the CRM object tag.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a description of the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterBranch: v.pipe(
        v.union([
          PublicOrFilterBranchSchema,
          PublicAndFilterBranchSchema,
          PublicNotAllFilterBranchSchema,
          PublicNotAnyFilterBranchSchema,
          PublicRestrictedFilterBranchSchema,
          PublicUnifiedEventsFilterBranchSchema,
          PublicAssociationFilterBranchSchema,
        ]),
        v.description(
          'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterPipelineIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A string representing the name of the CRM object tag.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicCrmObjectTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmObjectTags202609ObjectTypeIdTagId = os
  .route({
    method: 'DELETE',
    path: '/crm/object-tags/2026-09/{objectTypeId}/{tagId}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      'Delete a specific CRM object tag identified by its object type ID and tag ID. This operation will remove the tag from the system, and it will no longer be available for use or reference.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjectTags202609ObjectTypeIdTagId = os
  .route({
    method: 'PATCH',
    path: '/crm/object-tags/2026-09/{objectTypeId}/{tagId}',
    tags: ['Basic'],
    summary: 'Update tag (Partial)',
    description:
      'Update an existing CRM object tag in your HubSpot account. This endpoint allows you to modify properties of a specific tag identified by its tagId and objectTypeId. Use this to change tag attributes such as color, description, or associated filters.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      color: v.pipe(
        v.partial(v.object({})),
        v.description('An object representing the new color for the CRM object tag.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.pipe(
        v.partial(v.object({})),
        v.description('An object representing the new description for the CRM object tag.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranch: v.pipe(
        v.partial(v.object({})),
        v.description('An object representing the new filter branch for the CRM object tag.'),
        v.metadata({ examples: [null] }),
      ),
      filterPipelineIds: v.pipe(
        v.partial(v.object({})),
        v.description(
          'An object representing the new set of pipeline IDs associated with the CRM object tag.',
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.partial(v.object({})),
        v.description('An object representing the new name for the CRM object tag.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicCrmObjectTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
