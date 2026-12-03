import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ objectTypeId: type('string') }))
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
    type({
      objectTypeId: type('string'),
      color: type('string').describe(
        'The color associated with the CRM object tag. It is a string value.',
      ),
      'description?': type('string').describe(
        'A string providing additional information about the CRM object tag.',
      ),
      displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'An integer indicating the order in which the tag should be displayed.',
      ),
      filterBranch: type(
        type(
          type(
            type(
              type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
                PublicNotAllFilterBranchSchema,
              ),
            ).or(PublicNotAnyFilterBranchSchema),
          ).or(PublicRestrictedFilterBranchSchema),
        ).or(PublicUnifiedEventsFilterBranchSchema),
      )
        .or(PublicAssociationFilterBranchSchema)
        .describe(
          'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
        ),
      filterPipelineIds: type('string[]').describe(
        'An array of strings representing the IDs of the pipelines to which the tag applies.',
      ),
      name: type('string').describe('The name of the CRM object tag. It is a string value.'),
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
    type({
      objectTypeId: type('string'),
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      objectTypeId: type('string'),
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      color: type('string').describe(
        'A string specifying the color associated with the CRM object tag.',
      ),
      'description?': type('string').describe(
        'A string providing a description of the CRM object tag.',
      ),
      filterBranch: type(
        type(
          type(
            type(
              type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
                PublicNotAllFilterBranchSchema,
              ),
            ).or(PublicNotAnyFilterBranchSchema),
          ).or(PublicRestrictedFilterBranchSchema),
        ).or(PublicUnifiedEventsFilterBranchSchema),
      )
        .or(PublicAssociationFilterBranchSchema)
        .describe(
          'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
        ),
      filterPipelineIds: type('string[]').describe(
        'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
      ),
      name: type('string').describe('A string representing the name of the CRM object tag.'),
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
    type({
      objectTypeId: type('string'),
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      objectTypeId: type('string'),
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      color: type({}).describe('An object representing the new color for the CRM object tag.'),
      description: type({}).describe(
        'An object representing the new description for the CRM object tag.',
      ),
      filterBranch: type({}).describe(
        'An object representing the new filter branch for the CRM object tag.',
      ),
      filterPipelineIds: type({}).describe(
        'An object representing the new set of pipeline IDs associated with the CRM object tag.',
      ),
      name: type({}).describe('An object representing the new name for the CRM object tag.'),
    }),
  )
  .output(PublicCrmObjectTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
