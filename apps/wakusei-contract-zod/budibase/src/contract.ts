import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApplicationOutputSchema,
  ApplicationSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  ExecuteQueryOutputSchema,
  NameSearchSchema,
  QuerySearchSchema,
  RolesAssignSchema,
  RolesOutputSchema,
  RolesUnAssignSchema,
  RowOutputSchema,
  SearchOutputSchema,
  TableOutputSchema,
  TableSchema,
  TableSearchSchema,
  UserGroupListSchema,
  UserOutputSchema,
  UserSchema,
  UserSearchSchema,
  ViewOutputSchema,
  ViewSchema,
  ViewSearchSchema,
  WorkspaceOutputSchema,
  WorkspaceSchema,
  WorkspaceSearchSchema,
} from './components'

export const contract = {
  postApplications: oc
    .route({
      method: 'POST',
      path: '/applications',
      tags: ['applications'],
      summary: 'Create an application',
      deprecated: true,
      successDescription: 'Returns the created application.',
    })
    .input(ApplicationSchema)
    .output(ApplicationOutputSchema),
  getApplicationsAppId: oc
    .route({
      method: 'GET',
      path: '/applications/{appId}',
      tags: ['applications'],
      summary: 'Retrieve an application',
      deprecated: true,
      successDescription: 'Returns the retrieved application.',
    })
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .output(ApplicationOutputSchema),
  putApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/applications/{appId}',
      tags: ['applications'],
      summary: 'Update an application',
      deprecated: true,
      successDescription: 'Returns the updated application.',
    })
    .input(
      z.object({
        appId: z.string().default('{{appId}}'),
        name: z.string().meta({ description: 'The name of the app.' }),
        url: z
          .string()
          .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationOutputSchema),
  deleteApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/applications/{appId}',
      tags: ['applications'],
      summary: 'Delete an application',
      deprecated: true,
      successDescription: 'Returns the deleted application.',
    })
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .output(ApplicationOutputSchema),
  postApplicationsAppIdUnpublish: oc
    .route({
      method: 'POST',
      path: '/applications/{appId}/unpublish',
      tags: ['applications'],
      summary: 'Unpublish an application',
      deprecated: true,
      successStatus: 204,
      successDescription: 'The app was published successfully.',
    })
    .input(z.object({ appId: z.string().default('{{appId}}') })),
  postApplicationsAppIdPublish: oc
    .route({
      method: 'POST',
      path: '/applications/{appId}/publish',
      tags: ['applications'],
      summary: 'Publish an application',
      deprecated: true,
      successDescription: 'Returns the deployment object.',
    })
    .input(z.object({ appId: z.string().default('{{appId}}') }))
    .output(DeploymentOutputSchema),
  postApplicationsAppIdImport: oc
    .route({
      method: 'POST',
      path: '/applications/{appId}/import',
      tags: ['applications'],
      summary: 'Import an app to an existing app 🔒',
      description: 'This endpoint is only available on a business or enterprise license.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Application has been updated.',
    })
    .input(z.object({ appId: z.string().default('{{appId}}') })),
  postApplicationsAppIdExport: oc
    .route({
      method: 'POST',
      path: '/applications/{appId}/export',
      tags: ['applications'],
      summary: 'Export an app 🔒',
      description: 'This endpoint is only available on a business or enterprise license.',
      deprecated: true,
      successDescription:
        'A gzip tarball containing the app export, encrypted if password provided.',
    })
    .input(
      z.object({
        appId: z.string().default('{{appId}}'),
        encryptPassword: z
          .string()
          .meta({ description: 'An optional password used to encrypt the export.' }),
        excludeRows: z
          .boolean()
          .meta({
            description: 'Set whether the internal table rows should be excluded from the export.',
          }),
      }),
    ),
  postApplicationsSearch: oc
    .route({
      method: 'POST',
      path: '/applications/search',
      tags: ['applications'],
      summary: 'Search for applications',
      description: 'Based on application properties (currently only name) search for applications.',
      deprecated: true,
      successDescription:
        'Returns the applications that were found based on the search parameters.',
    })
    .input(NameSearchSchema)
    .output(ApplicationSearchSchema),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['metrics'],
    summary: 'Retrieve Budibase tenant metrics',
    description: 'Output metrics in OpenMetrics format compatible with Prometheus',
    successDescription: 'Returns tenant metrics.',
  }),
  postQueriesQueryId: oc
    .route({
      method: 'POST',
      path: '/queries/{queryId}',
      tags: ['queries'],
      summary: 'Execute a query',
      description:
        'Queries which have been created within a Budibase app can be executed using this,',
      successDescription: 'Returns the result of the query execution.',
    })
    .input(
      z.object({
        queryId: z.string(),
        parameters: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description:
                  'Key value properties of any type, depending on the query output schema.',
              }),
          )
          .meta({
            description:
              'This contains the required parameters for the query, this depends on query type, setup and bindings.',
          })
          .exactOptional(),
        pagination: z
          .object({
            page: z
              .string()
              .meta({ description: 'The page which has been returned from a previous query.' })
              .exactOptional(),
            limit: z
              .number()
              .meta({ description: 'The number of rows to return per page.' })
              .exactOptional(),
          })
          .meta({
            description:
              'For supported query types (currently on REST) pagination can be performed using these properties.',
          })
          .exactOptional(),
      }),
    )
    .output(ExecuteQueryOutputSchema),
  postQueriesSearch: oc
    .route({
      method: 'POST',
      path: '/queries/search',
      tags: ['queries'],
      summary: 'Search for queries',
      description: 'Based on query properties (currently only name) search for queries.',
      successDescription: 'Returns the queries found based on the search parameters.',
    })
    .input(NameSearchSchema)
    .output(QuerySearchSchema),
  postRolesAssign: oc
    .route({
      method: 'POST',
      path: '/roles/assign',
      tags: ['roles'],
      summary: 'Assign a role to a list of users',
      description: 'This is a business/enterprise only endpoint',
      successDescription: 'Returns a list of updated user IDs',
    })
    .input(RolesAssignSchema)
    .output(RolesOutputSchema),
  postRolesUnassign: oc
    .route({
      method: 'POST',
      path: '/roles/unassign',
      tags: ['roles'],
      summary: 'Un-assign a role from a list of users',
      description: 'This is a business/enterprise only endpoint',
      successDescription: 'Returns a list of updated user IDs',
    })
    .input(RolesUnAssignSchema)
    .output(RolesOutputSchema),
  postTablesTableIdRows: oc
    .route({
      method: 'POST',
      path: '/tables/{tableId}/rows',
      tags: ['rows'],
      summary: 'Create a row',
      description: 'Creates a row within the specified table.',
      successDescription:
        'Returns the created row, including the ID which has been generated for it. This can be found in the Budibase portal, viewed under the developer information.',
    })
    .input(z.object({ tableId: z.string() }))
    .output(RowOutputSchema),
  getTablesTableIdRowsRowId: oc
    .route({
      method: 'GET',
      path: '/tables/{tableId}/rows/{rowId}',
      tags: ['rows'],
      summary: 'Retrieve a row',
      description:
        'This gets a single row, it will be enriched with the full related rows, rather than the squashed "primaryDisplay" format returned by the search endpoint.',
      successDescription: 'Returns the retrieved row.',
    })
    .input(z.object({ tableId: z.string(), rowId: z.string() }))
    .output(RowOutputSchema),
  putTablesTableIdRowsRowId: oc
    .route({
      method: 'PUT',
      path: '/tables/{tableId}/rows/{rowId}',
      tags: ['rows'],
      summary: 'Update a row',
      description: 'Updates a row within the specified table.',
      successDescription:
        'Returns the created row, including the ID which has been generated for it.',
    })
    .input(z.object({ tableId: z.string(), rowId: z.string() }))
    .output(RowOutputSchema),
  deleteTablesTableIdRowsRowId: oc
    .route({
      method: 'DELETE',
      path: '/tables/{tableId}/rows/{rowId}',
      tags: ['rows'],
      summary: 'Delete a row',
      description: 'Deletes a row within the specified table.',
      successDescription:
        'Returns the deleted row, including the ID which has been generated for it.',
    })
    .input(z.object({ tableId: z.string(), rowId: z.string() }))
    .output(RowOutputSchema),
  postTablesTableIdRowsSearch: oc
    .route({
      method: 'POST',
      path: '/tables/{tableId}/rows/search',
      tags: ['rows'],
      summary: 'Search for rows',
      successDescription:
        'The response will contain an array of rows that match the search parameters.',
    })
    .input(
      z.object({
        tableId: z.string(),
        query: z.object({
          allOr: z
            .boolean()
            .meta({
              description:
                'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
            })
            .exactOptional(),
          string: z
            .record(
              z.string(),
              z.string().meta({ description: 'The value to search for in the column.' }),
            )
            .meta({
              description:
                'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
              examples: [{ columnName1: 'value', columnName2: 'value' }],
            })
            .exactOptional(),
          fuzzy: z
            .object({})
            .meta({
              description:
                "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
            })
            .exactOptional(),
          range: z
            .object({})
            .meta({
              description:
                'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
              examples: [{ columnName1: { low: 10, high: 20 } }],
            })
            .exactOptional(),
          equal: z
            .object({})
            .meta({
              description:
                'Searches for rows that have a column value that is exactly the value set.',
            })
            .exactOptional(),
          notEqual: z
            .object({})
            .meta({
              description:
                'Searches for any row which does not contain the specified column value.',
            })
            .exactOptional(),
          empty: z
            .object({})
            .meta({
              description:
                'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
              examples: [{ columnName1: '' }],
            })
            .exactOptional(),
          notEmpty: z
            .object({})
            .meta({ description: 'Searches for rows which have the specified column.' })
            .exactOptional(),
          oneOf: z
            .object({})
            .meta({
              description:
                'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
            })
            .exactOptional(),
          contains: z
            .object({})
            .meta({
              description:
                'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
              examples: [{ arrayColumn: ['a', 'b'] }],
            })
            .exactOptional(),
          notContains: z
            .object({})
            .meta({
              description:
                'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
              examples: [{ arrayColumn: ['a', 'b'] }],
            })
            .exactOptional(),
          containsAny: z
            .object({})
            .meta({
              description:
                'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
              examples: [{ arrayColumn: ['a', 'b'] }],
            })
            .exactOptional(),
        }),
        paginate: z
          .boolean()
          .meta({ description: 'Enables pagination, by default this is disabled.' })
          .exactOptional(),
        bookmark: z
          .xor([z.string(), z.int()])
          .meta({
            description:
              'If retrieving another page, the bookmark from the previous request must be supplied.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
          })
          .exactOptional(),
        sort: z
          .object({
            order: z
              .enum(['ascending', 'descending'])
              .meta({ description: 'The order of the sort, by default this is ascending.' })
              .exactOptional(),
            column: z
              .string()
              .meta({ description: 'The name of the column by which the rows will be sorted.' })
              .exactOptional(),
            type: z
              .enum(['string', 'number'])
              .meta({
                description:
                  'Defines whether the column should be treated as a string or as numbers when sorting.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A set of parameters describing the sort behaviour of the search.' })
          .exactOptional(),
      }),
    )
    .output(SearchOutputSchema),
  postTables: oc
    .route({
      method: 'POST',
      path: '/tables',
      tags: ['tables'],
      summary: 'Create a table',
      description: 'Create a table, this could be internal or external.',
      successDescription:
        'Returns the created table, including the ID which has been generated for it. This can be internal or external datasources.',
    })
    .input(TableSchema)
    .output(TableOutputSchema),
  getTablesTableId: oc
    .route({
      method: 'GET',
      path: '/tables/{tableId}',
      tags: ['tables'],
      summary: 'Retrieve a table',
      description: 'Lookup a table, this could be internal or external.',
      successDescription: 'Returns the retrieved table.',
    })
    .input(z.object({ tableId: z.string() }))
    .output(TableOutputSchema),
  putTablesTableId: oc
    .route({
      method: 'PUT',
      path: '/tables/{tableId}',
      tags: ['tables'],
      summary: 'Update a table',
      description: 'Update a table, this could be internal or external.',
      successDescription: 'Returns the updated table.',
    })
    .input(
      z.object({
        tableId: z.string(),
        name: z.string().meta({ description: 'The name of the table.' }),
        primaryDisplay: z
          .string()
          .meta({
            description:
              'The name of the column which should be used in relationship tags when relating to this table.',
          })
          .exactOptional(),
        schema: z.record(
          z.string(),
          z.xor([
            z.object({
              type: z
                .literal('link')
                .meta({ description: 'A relationship column.' })
                .exactOptional(),
              constraints: z
                .object({
                  type: z.string().exactOptional(),
                  presence: z
                    .xor([
                      z
                        .boolean()
                        .meta({ description: 'Defines whether the column is required or not.' }),
                      z
                        .object({
                          allowEmpty: z
                            .boolean()
                            .meta({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Defines whether the column is required or not.' }),
                    ])
                    .exactOptional(),
                  inclusion: z
                    .array(z.any())
                    .meta({ description: 'Defines the valid values for this column.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the column.' }).exactOptional(),
              autocolumn: z
                .boolean()
                .meta({ description: 'Defines whether the column is automatically generated.' })
                .exactOptional(),
              width: z
                .number()
                .meta({ description: 'Defines the width of the column in the data UI.' })
                .exactOptional(),
              fieldName: z
                .string()
                .meta({
                  description:
                    'The name of the column which a relationship column is related to in another table.',
                })
                .exactOptional(),
              tableId: z
                .string()
                .meta({
                  description: 'The ID of the table which a relationship column is related to.',
                })
                .exactOptional(),
              relationshipType: z
                .enum(['one-to-many', 'many-to-one', 'many-to-many'])
                .meta({
                  description:
                    'Defines the type of relationship that this column will be used for.',
                })
                .exactOptional(),
              through: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                })
                .exactOptional(),
              foreignKey: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                })
                .exactOptional(),
              throughFrom: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                })
                .exactOptional(),
              throughTo: z
                .string()
                .meta({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                })
                .exactOptional(),
            }),
            z.object({
              type: z.literal('formula').meta({ description: 'A formula column.' }).exactOptional(),
              constraints: z
                .object({
                  type: z.string().exactOptional(),
                  presence: z
                    .xor([
                      z
                        .boolean()
                        .meta({ description: 'Defines whether the column is required or not.' }),
                      z
                        .object({
                          allowEmpty: z
                            .boolean()
                            .meta({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Defines whether the column is required or not.' }),
                    ])
                    .exactOptional(),
                  inclusion: z
                    .array(z.any())
                    .meta({ description: 'Defines the valid values for this column.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the column.' }).exactOptional(),
              autocolumn: z
                .boolean()
                .meta({ description: 'Defines whether the column is automatically generated.' })
                .exactOptional(),
              width: z
                .number()
                .meta({ description: 'Defines the width of the column in the data UI.' })
                .exactOptional(),
              formula: z
                .string()
                .meta({
                  description:
                    'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                })
                .exactOptional(),
              formulaType: z
                .enum(['static', 'dynamic'])
                .meta({ description: 'Defines whether this is a static or dynamic formula.' })
                .exactOptional(),
            }),
            z.object({
              type: z
                .enum([
                  'string',
                  'longform',
                  'options',
                  'number',
                  'boolean',
                  'array',
                  'datetime',
                  'attachment',
                  'attachment_single',
                  'auto',
                  'ai',
                  'json',
                  'internal',
                  'barcodeqr',
                  'signature_single',
                  'bigint',
                  'bb_reference',
                  'bb_reference_single',
                ])
                .meta({
                  description:
                    'Defines the type of the column, most explain themselves, a link column is a relationship.',
                })
                .exactOptional(),
              constraints: z
                .object({
                  type: z.string().exactOptional(),
                  presence: z
                    .xor([
                      z
                        .boolean()
                        .meta({ description: 'Defines whether the column is required or not.' }),
                      z
                        .object({
                          allowEmpty: z
                            .boolean()
                            .meta({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Defines whether the column is required or not.' }),
                    ])
                    .exactOptional(),
                  inclusion: z
                    .array(z.any())
                    .meta({ description: 'Defines the valid values for this column.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the column.' }).exactOptional(),
              autocolumn: z
                .boolean()
                .meta({ description: 'Defines whether the column is automatically generated.' })
                .exactOptional(),
              width: z
                .number()
                .meta({ description: 'Defines the width of the column in the data UI.' })
                .exactOptional(),
            }),
          ]),
        ),
      }),
    )
    .output(TableOutputSchema),
  deleteTablesTableId: oc
    .route({
      method: 'DELETE',
      path: '/tables/{tableId}',
      tags: ['tables'],
      summary: 'Delete a table',
      description: 'Delete a table, this could be internal or external.',
      successDescription: 'Returns the deleted table.',
    })
    .input(z.object({ tableId: z.string() }))
    .output(TableOutputSchema),
  postTablesSearch: oc
    .route({
      method: 'POST',
      path: '/tables/search',
      tags: ['tables'],
      summary: 'Search for tables',
      description:
        'Based on table properties (currently only name) search for tables. This could be an internal or an external table.',
      successDescription: 'Returns the found tables, based on the search parameters.',
    })
    .input(NameSearchSchema)
    .output(TableSearchSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['users'],
      summary: 'Create a user',
      successDescription: 'Returns the created user.',
    })
    .input(UserSchema)
    .output(UserOutputSchema),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['users'],
      summary: 'Retrieve a user',
      successDescription: 'Returns the retrieved user.',
    })
    .input(z.object({ userId: z.string() }))
    .output(UserOutputSchema),
  putUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}',
      tags: ['users'],
      summary: 'Update a user',
      successDescription: 'Returns the updated user.',
    })
    .input(
      z.object({
        userId: z.string(),
        email: z
          .string()
          .meta({ description: 'The email address of the user, this must be unique.' }),
        password: z
          .string()
          .meta({
            description:
              'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
          })
          .exactOptional(),
        status: z
          .literal('active')
          .meta({ description: 'The status of the user, if they are active.' })
          .exactOptional(),
        firstName: z.string().meta({ description: 'The first name of the user' }).exactOptional(),
        lastName: z.string().meta({ description: 'The last name of the user' }).exactOptional(),
        forceResetPassword: z
          .boolean()
          .meta({
            description: 'If set to true forces the user to reset their password on first login.',
          })
          .exactOptional(),
        builder: z
          .object({
            global: z
              .boolean()
              .meta({
                description: 'If set to true the user will be able to build any app in the system.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
          })
          .exactOptional(),
        admin: z
          .object({
            global: z
              .boolean()
              .meta({
                description: 'If set to true the user will be able to administrate the system.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
          })
          .exactOptional(),
        roles: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
              }),
          )
          .meta({
            description:
              'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
          })
          .exactOptional(),
        userGroups: z
          .array(z.string().regex(/^gr_/))
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
          })
          .exactOptional(),
      }),
    )
    .output(UserOutputSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}',
      tags: ['users'],
      summary: 'Delete a user',
      successDescription: 'Returns the deleted user.',
    })
    .input(z.object({ userId: z.string() }))
    .output(UserOutputSchema),
  postUsersSearch: oc
    .route({
      method: 'POST',
      path: '/users/search',
      tags: ['users'],
      summary: 'Search for users',
      description: 'Based on user properties (currently only name) search for users.',
      successDescription: 'Returns the found users based on search parameters.',
    })
    .input(NameSearchSchema)
    .output(UserSearchSchema),
  postViews: oc
    .route({
      method: 'POST',
      path: '/views',
      tags: ['views'],
      summary: 'Create a view',
      description: 'Create a view, this can be against an internal or external table.',
      successDescription:
        'Returns the created view, including the ID which has been generated for it.',
    })
    .input(ViewSchema)
    .output(ViewOutputSchema),
  getViewsViewId: oc
    .route({
      method: 'GET',
      path: '/views/{viewId}',
      tags: ['views'],
      summary: 'Retrieve a view',
      description: 'Lookup a view, this could be internal or external.',
      successDescription: 'Returns the retrieved view.',
    })
    .input(z.object({ viewId: z.string() }))
    .output(ViewOutputSchema),
  putViewsViewId: oc
    .route({
      method: 'PUT',
      path: '/views/{viewId}',
      tags: ['views'],
      summary: 'Update a view',
      description: 'Update a view, this can be against an internal or external table.',
      successDescription: 'Returns the updated view.',
    })
    .input(
      z.object({
        viewId: z.string(),
        name: z.string().meta({ description: 'The name of the view.' }),
        tableId: z.string().meta({ description: 'The ID of the table this view is based on.' }),
        type: z
          .literal('calculation')
          .meta({ description: 'The type of view - standard (empty value) or calculation.' })
          .exactOptional(),
        primaryDisplay: z
          .string()
          .meta({
            description:
              'A column used to display rows from this view - usually used when rendered in tables.',
          })
          .exactOptional(),
        query: z
          .object({
            logicalOperator: z
              .enum(['all', 'any'])
              .meta({
                description:
                  'When using groups this defines whether all of the filters must match, or only one of them.',
              })
              .exactOptional(),
            onEmptyFilter: z
              .enum(['all', 'none'])
              .meta({
                description: 'If no filters match, should the view return all rows, or no rows.',
              })
              .exactOptional(),
            groups: z
              .array(
                z.object({
                  logicalOperator: z
                    .enum(['all', 'any'])
                    .meta({
                      description:
                        'When using groups this defines whether all of the filters must match, or only one of them.',
                    })
                    .exactOptional(),
                  filters: z
                    .array(
                      z.object({
                        operator: z
                          .enum([
                            'equal',
                            'notEqual',
                            'empty',
                            'notEmpty',
                            'fuzzy',
                            'string',
                            'contains',
                            'notContains',
                            'containsAny',
                            'oneOf',
                            'notOneOf',
                            'range',
                          ])
                          .meta({
                            description: 'The type of search operation which is being performed.',
                          })
                          .exactOptional(),
                        field: z
                          .string()
                          .meta({ description: 'The field in the view to perform the search on.' })
                          .exactOptional(),
                        value: z
                          .xor([
                            z.string(),
                            z.number(),
                            z.boolean(),
                            z.object({}),
                            z.array(z.any()),
                          ])
                          .meta({
                            description:
                              'The value to search for - the type will depend on the operator in use.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A list of filters to apply' })
                    .exactOptional(),
                  groups: z
                    .array(
                      z.object({
                        logicalOperator: z
                          .enum(['all', 'any'])
                          .meta({
                            description:
                              'When using groups this defines whether all of the filters must match, or only one of them.',
                          })
                          .exactOptional(),
                        filters: z
                          .array(
                            z.object({
                              operator: z
                                .enum([
                                  'equal',
                                  'notEqual',
                                  'empty',
                                  'notEmpty',
                                  'fuzzy',
                                  'string',
                                  'contains',
                                  'notContains',
                                  'containsAny',
                                  'oneOf',
                                  'notOneOf',
                                  'range',
                                ])
                                .meta({
                                  description:
                                    'The type of search operation which is being performed.',
                                })
                                .exactOptional(),
                              field: z
                                .string()
                                .meta({
                                  description: 'The field in the view to perform the search on.',
                                })
                                .exactOptional(),
                              value: z
                                .xor([
                                  z.string(),
                                  z.number(),
                                  z.boolean(),
                                  z.object({}),
                                  z.array(z.any()),
                                ])
                                .meta({
                                  description:
                                    'The value to search for - the type will depend on the operator in use.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'A list of filters to apply' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A grouping of filters to be applied.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'A grouping of filters to be applied.' })
              .exactOptional(),
          })
          .meta({ description: 'Search parameters for view' })
          .exactOptional(),
        sort: z
          .xor([
            z.object({
              field: z
                .string()
                .meta({ description: 'The field from the table/view schema to sort on.' }),
              order: z
                .enum(['ascending', 'descending'])
                .meta({ description: 'The order in which to sort.' })
                .exactOptional(),
              type: z
                .enum(['string', 'number'])
                .meta({
                  description: 'The type of sort to perform (by number, or by alphabetically).',
                })
                .exactOptional(),
            }),
            z.array(
              z.object({
                field: z
                  .string()
                  .meta({ description: 'The field from the table/view schema to sort on.' }),
                order: z
                  .enum(['ascending', 'descending'])
                  .meta({ description: 'The order in which to sort.' })
                  .exactOptional(),
                type: z
                  .enum(['string', 'number'])
                  .meta({
                    description: 'The type of sort to perform (by number, or by alphabetically).',
                  })
                  .exactOptional(),
              }),
            ),
          ])
          .exactOptional(),
        schema: z.record(
          z.string(),
          z.xor([
            z.object({
              visible: z
                .boolean()
                .meta({
                  description:
                    'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                })
                .exactOptional(),
              readonly: z
                .boolean()
                .meta({
                  description:
                    "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                })
                .exactOptional(),
              order: z
                .int()
                .meta({
                  description:
                    'A number defining where the column shows up in tables, lowest being first.',
                })
                .exactOptional(),
              width: z
                .int()
                .meta({
                  description:
                    'A width for the column, defined in pixels - this affects rendering in tables.',
                })
                .exactOptional(),
              column: z
                .array(z.object({ readonly: z.boolean().exactOptional() }))
                .meta({
                  description:
                    'If this is a relationship column, we can set the columns we wish to include',
                })
                .exactOptional(),
            }),
            z.object({
              calculationType: z
                .enum(['sum', 'avg', 'count', 'min', 'max'])
                .meta({
                  description:
                    'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                })
                .exactOptional(),
              field: z
                .string()
                .meta({ description: 'The field from the table to perform the calculation on.' })
                .exactOptional(),
              distinct: z
                .boolean()
                .meta({
                  description:
                    'Can be used in tandem with the count calculation type, to count unique entries.',
                })
                .exactOptional(),
            }),
          ]),
        ),
      }),
    )
    .output(ViewOutputSchema),
  deleteViewsViewId: oc
    .route({
      method: 'DELETE',
      path: '/views/{viewId}',
      tags: ['views'],
      summary: 'Delete a view',
      description: 'Delete a view, this can be against an internal or external table.',
      successDescription: 'Returns the deleted view.',
    })
    .input(z.object({ viewId: z.string() }))
    .output(ViewOutputSchema),
  postViewsSearch: oc
    .route({
      method: 'POST',
      path: '/views/search',
      tags: ['views'],
      summary: 'Search for views',
      description: 'Based on view properties (currently only name) search for views.',
      successDescription: 'Returns the found views, based on the search parameters.',
    })
    .input(NameSearchSchema)
    .output(ViewSearchSchema),
  postViewsViewIdRowsSearch: oc
    .route({
      method: 'POST',
      path: '/views/{viewId}/rows/search',
      tags: ['rows'],
      summary: 'Search for rows in a view',
      successDescription:
        'The response will contain an array of rows that match the search parameters.',
    })
    .input(
      z.object({
        viewId: z.string(),
        query: z.object({
          allOr: z
            .boolean()
            .meta({
              description:
                'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
            })
            .exactOptional(),
          string: z
            .record(
              z.string(),
              z.string().meta({ description: 'The value to search for in the column.' }),
            )
            .meta({
              description:
                'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
              examples: [{ columnName1: 'value', columnName2: 'value' }],
            })
            .exactOptional(),
          fuzzy: z
            .object({})
            .meta({
              description:
                "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
            })
            .exactOptional(),
          range: z
            .object({})
            .meta({
              description:
                'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
              examples: [{ columnName1: { low: 10, high: 20 } }],
            })
            .exactOptional(),
          equal: z
            .object({})
            .meta({
              description:
                'Searches for rows that have a column value that is exactly the value set.',
            })
            .exactOptional(),
          notEqual: z
            .object({})
            .meta({
              description:
                'Searches for any row which does not contain the specified column value.',
            })
            .exactOptional(),
          empty: z
            .object({})
            .meta({
              description:
                'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
              examples: [{ columnName1: '' }],
            })
            .exactOptional(),
          notEmpty: z
            .object({})
            .meta({ description: 'Searches for rows which have the specified column.' })
            .exactOptional(),
          oneOf: z
            .object({})
            .meta({
              description:
                'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
            })
            .exactOptional(),
          contains: z
            .object({})
            .meta({
              description:
                'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
              examples: [{ arrayColumn: ['a', 'b'] }],
            })
            .exactOptional(),
          notContains: z
            .object({})
            .meta({
              description:
                'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
              examples: [{ arrayColumn: ['a', 'b'] }],
            })
            .exactOptional(),
          containsAny: z
            .object({})
            .meta({
              description:
                'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
              examples: [{ arrayColumn: ['a', 'b'] }],
            })
            .exactOptional(),
        }),
        paginate: z
          .boolean()
          .meta({ description: 'Enables pagination, by default this is disabled.' })
          .exactOptional(),
        bookmark: z
          .xor([z.string(), z.int()])
          .meta({
            description:
              'If retrieving another page, the bookmark from the previous request must be supplied.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
          })
          .exactOptional(),
        sort: z
          .object({
            order: z
              .enum(['ascending', 'descending'])
              .meta({ description: 'The order of the sort, by default this is ascending.' })
              .exactOptional(),
            column: z
              .string()
              .meta({ description: 'The name of the column by which the rows will be sorted.' })
              .exactOptional(),
            type: z
              .enum(['string', 'number'])
              .meta({
                description:
                  'Defines whether the column should be treated as a string or as numbers when sorting.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A set of parameters describing the sort behaviour of the search.' })
          .exactOptional(),
      }),
    )
    .output(SearchOutputSchema),
  postWorkspaces: oc
    .route({
      method: 'POST',
      path: '/workspaces',
      tags: ['workspaces'],
      summary: 'Create a workspace',
      successDescription: 'Returns the created workspace.',
    })
    .input(WorkspaceSchema)
    .output(WorkspaceOutputSchema),
  getWorkspacesWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}',
      tags: ['workspaces'],
      summary: 'Retrieve a workspace',
      successDescription: 'Returns the retrieved workspace.',
    })
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(WorkspaceOutputSchema),
  putWorkspacesWorkspaceId: oc
    .route({
      method: 'PUT',
      path: '/workspaces/{workspaceId}',
      tags: ['workspaces'],
      summary: 'Update a workspace',
      successDescription: 'Returns the updated workspace.',
    })
    .input(
      z.object({
        workspaceId: z.string().default('{{workspaceId}}'),
        name: z.string().meta({ description: 'The name of the app.' }),
        url: z
          .string()
          .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' })
          .exactOptional(),
      }),
    )
    .output(WorkspaceOutputSchema),
  deleteWorkspacesWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/{workspaceId}',
      tags: ['workspaces'],
      summary: 'Delete a workspace',
      successDescription: 'Returns the deleted workspace.',
    })
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(WorkspaceOutputSchema),
  postWorkspacesWorkspaceIdPublish: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/publish',
      tags: ['workspaces'],
      summary: 'Publish a workspace',
      successDescription: 'Returns the deployment object.',
    })
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(DeploymentOutputSchema),
  postWorkspacesWorkspaceIdUnpublish: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/unpublish',
      tags: ['workspaces'],
      summary: 'Unpublish a workspace',
      successStatus: 204,
      successDescription: 'The workspace was published successfully.',
    })
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
  postWorkspacesWorkspaceIdImport: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/import',
      tags: ['workspaces'],
      summary: 'Import a workspace to an existing workspace 🔒',
      description: 'This endpoint is only available on an enterprise license.',
      successStatus: 204,
      successDescription: 'Workspace has been updated.',
    })
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
  postWorkspacesWorkspaceIdExport: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/export',
      tags: ['workspaces'],
      summary: 'Export a workspace 🔒',
      description: 'This endpoint is only available on an enterprise license.',
      successDescription:
        'A gzip tarball containing the workspace export, encrypted if password provided.',
    })
    .input(
      z.object({
        workspaceId: z.string().default('{{workspaceId}}'),
        encryptPassword: z
          .string()
          .meta({ description: 'An optional password used to encrypt the export.' }),
        excludeRows: z
          .boolean()
          .meta({
            description: 'Set whether the internal table rows should be excluded from the export.',
          }),
      }),
    ),
  getWorkspacesWorkspaceIdGroups: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspaceId}/groups',
      tags: ['workspaces'],
      summary: 'List user groups for a workspace',
      description:
        'Returns groups that grant role or builder access to this workspace. Requires a global admin API key and the user groups and expanded public API features. Both development and production workspace IDs are accepted. SCIM-managed groups are included but their memberships cannot be changed through the public user API.',
      successDescription: 'Returns the groups associated with the workspace.',
    })
    .input(z.object({ workspaceId: z.string().default('{{workspaceId}}') }))
    .output(UserGroupListSchema),
  postWorkspacesSearch: oc
    .route({
      method: 'POST',
      path: '/workspaces/search',
      tags: ['workspaces'],
      summary: 'Search for workspaces',
      description: 'Based on workspace properties (currently only name) search for workspaces.',
      successDescription: 'Returns the workspaces that were found based on the search parameters.',
    })
    .input(NameSearchSchema)
    .output(WorkspaceSearchSchema),
}
