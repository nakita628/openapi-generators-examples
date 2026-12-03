import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GroupCategorySchema, GroupNewSchema, GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listGroups').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupNewSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('createGroup').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsCategories: t.procedure
    .input(Schema.toStandardSchemaV1(GroupCategorySchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('CreateGroupCategory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsCategoriesGroupCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Group category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('GetGroupCategoryDetails').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsCategoriesGroupCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Group category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Group category description',
              jsonSchemaExamples: ['Nodes by hardware provider'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the group category',
            jsonSchemaExamples: ['Hardware groups'],
          }),
          parent: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The parent category of the groups',
            jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('UpdateGroupCategory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsCategoriesGroupCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Group category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('DeleteGroupCategory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsTree: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('GetGroupTree').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            groupCategories: Schema.Struct({}).annotate({
              description: 'Group tree',
              jsonSchemaExamples: [null],
            }),
          }).annotate({
            jsonSchemaExamples: [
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
                            {
                              attribute: 'OS',
                              comparator: 'eq',
                              objectType: 'node',
                              value: 'Linux',
                            },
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
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('groupDetails').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          category: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: "Id of the new group's category",
              jsonSchemaExamples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Group description',
              jsonSchemaExamples: ['Documentation for the group'],
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the group',
              jsonSchemaExamples: ['Ubuntu 18.04 nodes'],
            }),
          ),
          dynamic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Should the group be dynamically refreshed (if not, it is a static group)',
          }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Enable or disable the group',
          }),
          query: Schema.Struct({
            composition: Schema.Literals(['and', 'or'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
              .annotate({
                description: 'Boolean operator to use between each  `where` criteria.',
                jsonSchemaExamples: ['and'],
              }),
            select: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('node'))).annotate(
              {
                description:
                  'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              },
            ),
            where: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  attribute: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Attribute to compare',
                      jsonSchemaExamples: ['OS'],
                    }),
                  ),
                  comparator: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Comparator to use',
                      jsonSchemaExamples: ['eq'],
                    }),
                  ),
                  objectType: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Type of the object',
                      jsonSchemaExamples: ['node'],
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Value to compare against',
                      jsonSchemaExamples: ['Linux'],
                    }),
                  ),
                }),
              ).annotate({ description: 'List of criteria' }),
            ),
          }).annotate({
            description:
              'The criteria defining the group. If not provided, the group will be empty.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateGroup').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteGroup').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdReload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('reloadGroup').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
