import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupCategorySchema, GroupNewSchema, GroupSchema } from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups'],
    summary: 'List all groups',
    description: 'List all groups',
    successDescription: 'Groups information',
  })
  .output(
    type({
      action: type("'listGroups'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroups = os
  .route({
    method: 'PUT',
    path: '/groups',
    tags: ['Groups'],
    summary: 'Create a group',
    description: 'Create a new group based in provided parameters',
    successDescription: 'Group information',
  })
  .input(GroupNewSchema)
  .output(
    type({
      action: type("'createGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsCategories = os
  .route({
    method: 'PUT',
    path: '/groups/categories',
    tags: ['Groups'],
    summary: 'Create a group category',
    description: 'Create a new group category',
    successDescription: 'Groups category information',
  })
  .input(GroupCategorySchema)
  .output(
    type({
      action: type("'CreateGroupCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsCategoriesGroupCategoryId = os
  .route({
    method: 'GET',
    path: '/groups/categories/{groupCategoryId}',
    tags: ['Groups'],
    summary: 'Get group category details',
    description: 'Get detailed information about a group category',
    successDescription: 'Groups category information',
  })
  .input(type({ groupCategoryId: type('string.uuid').describe('Group category id') }))
  .output(
    type({
      action: type("'GetGroupCategoryDetails'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsCategoriesGroupCategoryId = os
  .route({
    method: 'POST',
    path: '/groups/categories/{groupCategoryId}',
    tags: ['Groups'],
    summary: 'Update group category details',
    description: 'Update detailed information about a group category',
    successDescription: 'Groups category information',
  })
  .input(
    type({
      groupCategoryId: type('string.uuid').describe('Group category id'),
      'description?': type('string').describe('Group category description'),
      name: type('string').describe('Name of the group category'),
      parent: type('string.uuid').describe('The parent category of the groups'),
    }),
  )
  .output(
    type({
      action: type("'UpdateGroupCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsCategoriesGroupCategoryId = os
  .route({
    method: 'DELETE',
    path: '/groups/categories/{groupCategoryId}',
    tags: ['Groups'],
    summary: 'Delete group category',
    description:
      'Delete a group category. It must have no child groups and no children categories.',
    successDescription: 'Groups category information',
  })
  .input(type({ groupCategoryId: type('string.uuid').describe('Group category id') }))
  .output(
    type({
      action: type("'DeleteGroupCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsTree = os
  .route({
    method: 'GET',
    path: '/groups/tree',
    tags: ['Groups'],
    summary: 'Get groups tree',
    description: 'Get all available groups and their categories in a tree',
    successDescription: 'Groups information',
  })
  .output(
    type({
      action: type("'GetGroupTree'").describe('The id of the action'),
      data: type({ groupCategories: type({}).describe('Group tree') }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Get group details',
    description: 'Get detailed information about a group',
    successDescription: 'Groups information',
  })
  .input(type({ groupId: type('string.uuid') }))
  .output(
    type({
      action: type("'groupDetails'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupId = os
  .route({
    method: 'POST',
    path: '/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Update group details',
    description: 'Update detailed information about a group',
    successDescription: 'Groups information',
  })
  .input(
    type({
      groupId: type('string.uuid'),
      'category?': type('string.uuid').describe("Id of the new group's category"),
      'description?': type('string').describe('Group description'),
      'displayName?': type('string').describe('Name of the group'),
      'dynamic?': type('boolean').describe(
        'Should the group be dynamically refreshed (if not, it is a static group)',
      ),
      'enabled?': type('boolean').describe('Enable or disable the group'),
      'query?': type({
        'composition?': type("'and' | 'or'").describe(
          'Boolean operator to use between each  `where` criteria.',
        ),
        'select?': type('string').describe(
          'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
        ),
        'where?': type(
          type({
            'attribute?': type('string').describe('Attribute to compare'),
            'comparator?': type('string').describe('Comparator to use'),
            'objectType?': type('string').describe('Type of the object'),
            'value?': type('string').describe('Value to compare against'),
          }),
        )
          .array()
          .describe('List of criteria'),
      }).describe('The criteria defining the group. If not provided, the group will be empty.'),
    }),
  )
  .output(
    type({
      action: type("'updateGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Delete a group',
    description: 'Update detailed information about a group',
    successDescription: 'Groups information',
  })
  .input(type({ groupId: type('string.uuid') }))
  .output(
    type({
      action: type("'deleteGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdReload = os
  .route({
    method: 'POST',
    path: '/groups/{groupId}/reload',
    tags: ['Groups'],
    summary: 'Reload a group',
    description: 'Recompute the content of a group',
    successDescription: 'Groups information',
  })
  .input(type({ groupId: type('string.uuid') }))
  .output(
    type({
      action: type("'reloadGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
