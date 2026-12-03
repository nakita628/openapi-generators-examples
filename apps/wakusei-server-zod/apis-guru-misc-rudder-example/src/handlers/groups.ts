import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      action: z.literal('listGroups').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.array(GroupSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('createGroup').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.array(GroupSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('CreateGroupCategory').meta({ description: 'The id of the action' }),
      data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({
      groupCategoryId: z
        .uuid()
        .meta({
          description: 'Group category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
    }),
  )
  .output(
    z.object({
      action: z.literal('GetGroupCategoryDetails').meta({ description: 'The id of the action' }),
      data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      groupCategoryId: z
        .uuid()
        .meta({
          description: 'Group category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      description: z
        .string()
        .meta({
          description: 'Group category description',
          examples: ['Nodes by hardware provider'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the group category', examples: ['Hardware groups'] }),
      parent: z
        .uuid()
        .meta({
          description: 'The parent category of the groups',
          examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
        }),
    }),
  )
  .output(
    z.object({
      action: z.literal('UpdateGroupCategory').meta({ description: 'The id of the action' }),
      data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({
      groupCategoryId: z
        .uuid()
        .meta({
          description: 'Group category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
    }),
  )
  .output(
    z.object({
      action: z.literal('DeleteGroupCategory').meta({ description: 'The id of the action' }),
      data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('GetGroupTree').meta({ description: 'The id of the action' }),
      data: z
        .object({
          groupCategories: z.object({}).meta({ description: 'Group tree', examples: [null] }),
        })
        .meta({
          examples: [
            {
              categories: [
                {
                  categories: [],
                  description: 'That category holds all the system and special target',
                  groups: [
                    {
                      description:
                        'All nodes known by Rudder directly connected to the root server',
                      displayName: 'All nodes managed by root policy server',
                      dynamic: true,
                      enabled: true,
                      id: 'hasPolicyServer-root',
                      nodeIds: [
                        'dd404bda-2785-4959-abaa-8f37a0bbd85e',
                        'f6223b0e-e2aa-4d1f-b6d1-74de8ea8e513',
                        'root',
                      ],
                      query: {
                        composition: 'And',
                        select: 'nodeAndPolicyServer',
                        where: [
                          {
                            attribute: 'policyServerId',
                            comparator: 'eq',
                            objectType: 'node',
                            value: 'root',
                          },
                        ],
                      },
                    },
                  ],
                  id: 'SystemGroups',
                  name: 'System groups',
                  parent: 'GroupRoot',
                },
                {
                  categories: [],
                  description: '',
                  groups: [
                    {
                      description: '',
                      displayName: 'Linux nodes',
                      dynamic: false,
                      enabled: true,
                      id: '79d83ff9-24d8-4be6-b1f7-cbb1c173f7a5',
                      nodeIds: [],
                      query: {
                        composition: 'And',
                        select: 'node',
                        where: [
                          { attribute: 'OS', comparator: 'eq', objectType: 'node', value: 'Linux' },
                        ],
                      },
                    },
                  ],
                  id: '38dd2107-a73b-45fb-916d-e110312abb87',
                  name: 'production groups',
                  parent: 'GroupRoot',
                },
              ],
              description:
                'This is the root category for the groups (both dynamic and static) and group categories',
              groups: [
                {
                  description: '',
                  displayName: 'Test Clients',
                  dynamic: true,
                  enabled: true,
                  id: 'af208515-c2f2-4577-bbf4-9fffebbe6629',
                  nodeIds: [],
                  query: {
                    composition: 'Or',
                    select: 'node',
                    where: [
                      {
                        attribute: 'nodeHostname',
                        comparator: 'regex',
                        objectType: 'node',
                        value: 'servername.*company.net',
                      },
                      {
                        attribute: 'nodeHostname',
                        comparator: 'regex',
                        objectType: 'node',
                        value: 'lt serverbla.*company.net',
                      },
                    ],
                  },
                },
                {
                  description: '',
                  displayName: 'Test Clients',
                  dynamic: true,
                  enabled: true,
                  id: 'd7634b2d-7189-422b-9971-24c29b75da46',
                  nodeIds: [],
                  query: {
                    composition: 'Or',
                    select: 'node',
                    where: [
                      {
                        attribute: 'nodeHostname',
                        comparator: 'regex',
                        objectType: 'node',
                        value: 'servername.*company.net',
                      },
                      {
                        attribute: 'nodeHostname',
                        comparator: 'regex',
                        objectType: 'node',
                        value: 'lt serverbla.*company.net',
                      },
                    ],
                  },
                },
              ],
              id: 'GroupRoot',
              name: 'Root of the group and group categories',
              parent: 'GroupRoot',
            },
          ],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('groupDetails').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.array(GroupSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      category: z
        .uuid()
        .meta({
          description: "Id of the new group's category",
          examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Group description', examples: ['Documentation for the group'] })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] })
        .exactOptional(),
      dynamic: z
        .boolean()
        .default(true)
        .meta({
          description: 'Should the group be dynamically refreshed (if not, it is a static group)',
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Enable or disable the group' })
        .exactOptional(),
      query: z
        .object({
          composition: z
            .enum(['and', 'or'])
            .default('and')
            .meta({
              description: 'Boolean operator to use between each  `where` criteria.',
              examples: ['and'],
            })
            .exactOptional(),
          select: z
            .string()
            .default('node')
            .meta({
              description:
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            })
            .exactOptional(),
          where: z
            .array(
              z.object({
                attribute: z
                  .string()
                  .meta({ description: 'Attribute to compare', examples: ['OS'] })
                  .exactOptional(),
                comparator: z
                  .string()
                  .meta({ description: 'Comparator to use', examples: ['eq'] })
                  .exactOptional(),
                objectType: z
                  .string()
                  .meta({ description: 'Type of the object', examples: ['node'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ description: 'Value to compare against', examples: ['Linux'] })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of criteria' })
            .exactOptional(),
        })
        .meta({
          description: 'The criteria defining the group. If not provided, the group will be empty.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      action: z.literal('updateGroup').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.array(GroupSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('deleteGroup').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.array(GroupSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('reloadGroup').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.array(GroupSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
