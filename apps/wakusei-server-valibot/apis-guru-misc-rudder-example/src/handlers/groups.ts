import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('listGroups'), v.description('The id of the action')),
      data: v.object({ groups: v.array(GroupSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('createGroup'), v.description('The id of the action')),
      data: v.object({ groups: v.array(GroupSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('CreateGroupCategory'), v.description('The id of the action')),
      data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group category id'),
        v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('GetGroupCategoryDetails'), v.description('The id of the action')),
      data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group category id'),
        v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Group category description'),
          v.metadata({ examples: ['Nodes by hardware provider'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the group category'),
        v.metadata({ examples: ['Hardware groups'] }),
      ),
      parent: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The parent category of the groups'),
        v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('UpdateGroupCategory'), v.description('The id of the action')),
      data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group category id'),
        v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('DeleteGroupCategory'), v.description('The id of the action')),
      data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('GetGroupTree'), v.description('The id of the action')),
      data: v.pipe(
        v.object({
          groupCategories: v.pipe(
            v.object({}),
            v.description('Group tree'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({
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
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('groupDetails'), v.description('The id of the action')),
      data: v.object({ groups: v.array(GroupSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
      category: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("Id of the new group's category"),
          v.metadata({ examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Group description'),
          v.metadata({ examples: ['Documentation for the group'] }),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the group'),
          v.metadata({ examples: ['Ubuntu 18.04 nodes'] }),
        ),
      ),
      dynamic: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Should the group be dynamically refreshed (if not, it is a static group)'),
        ),
      ),
      enabled: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.description('Enable or disable the group')),
      ),
      query: v.optional(
        v.pipe(
          v.object({
            composition: v.pipe(
              v.optional(v.picklist(['and', 'or']), 'and'),
              v.description('Boolean operator to use between each  `where` criteria.'),
              v.metadata({ examples: ['and'] }),
            ),
            select: v.pipe(
              v.optional(v.string(), 'node'),
              v.description(
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              ),
            ),
            where: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      attribute: v.pipe(
                        v.string(),
                        v.description('Attribute to compare'),
                        v.metadata({ examples: ['OS'] }),
                      ),
                      comparator: v.pipe(
                        v.string(),
                        v.description('Comparator to use'),
                        v.metadata({ examples: ['eq'] }),
                      ),
                      objectType: v.pipe(
                        v.string(),
                        v.description('Type of the object'),
                        v.metadata({ examples: ['node'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description('Value to compare against'),
                        v.metadata({ examples: ['Linux'] }),
                      ),
                    }),
                  ),
                ),
                v.description('List of criteria'),
              ),
            ),
          }),
          v.description(
            'The criteria defining the group. If not provided, the group will be empty.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateGroup'), v.description('The id of the action')),
      data: v.object({ groups: v.array(GroupSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('deleteGroup'), v.description('The id of the action')),
      data: v.object({ groups: v.array(GroupSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      groupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('reloadGroup'), v.description('The id of the action')),
      data: v.object({ groups: v.array(GroupSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
