import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ appId: type('string') }))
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
      type({
        appId: type('string'),
        name: type('string').describe('The name of the app.'),
        'url?': type('string').describe(
          'The URL by which the app is accessed, this must be URL encoded.',
        ),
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
    .input(type({ appId: type('string') }))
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
    .input(type({ appId: type('string') })),
  postApplicationsAppIdPublish: oc
    .route({
      method: 'POST',
      path: '/applications/{appId}/publish',
      tags: ['applications'],
      summary: 'Publish an application',
      deprecated: true,
      successDescription: 'Returns the deployment object.',
    })
    .input(type({ appId: type('string') }))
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
    .input(type({ appId: type('string') })),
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
      type({
        appId: type('string'),
        encryptPassword: type('string').describe(
          'An optional password used to encrypt the export.',
        ),
        excludeRows: type('boolean').describe(
          'Set whether the internal table rows should be excluded from the export.',
        ),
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
      type({
        queryId: type('string'),
        'parameters?': type({
          '[string]': type('unknown').describe(
            'Key value properties of any type, depending on the query output schema.',
          ),
        }).describe(
          'This contains the required parameters for the query, this depends on query type, setup and bindings.',
        ),
        'pagination?': type({
          'page?': type('string').describe(
            'The page which has been returned from a previous query.',
          ),
          'limit?': type('number').describe('The number of rows to return per page.'),
        }).describe(
          'For supported query types (currently on REST) pagination can be performed using these properties.',
        ),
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
    .input(type({ tableId: type('string') }))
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
    .input(type({ tableId: type('string'), rowId: type('string') }))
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
    .input(type({ tableId: type('string'), rowId: type('string') }))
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
    .input(type({ tableId: type('string'), rowId: type('string') }))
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
      type({
        tableId: type('string'),
        query: type({
          'allOr?': type('boolean').describe(
            'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
          ),
          'string?': type({
            '[string]': type('string').describe('The value to search for in the column.'),
          }).describe(
            'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
          ),
          'fuzzy?': type({}).describe(
            "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
          ),
          'range?': type({}).describe(
            'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
          ),
          'equal?': type({}).describe(
            'Searches for rows that have a column value that is exactly the value set.',
          ),
          'notEqual?': type({}).describe(
            'Searches for any row which does not contain the specified column value.',
          ),
          'empty?': type({}).describe(
            'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
          ),
          'notEmpty?': type({}).describe('Searches for rows which have the specified column.'),
          'oneOf?': type({}).describe(
            'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
          ),
          'contains?': type({}).describe(
            'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
          ),
          'notContains?': type({}).describe(
            'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
          ),
          'containsAny?': type({}).describe(
            'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
          ),
        }),
        'paginate?': type('boolean').describe('Enables pagination, by default this is disabled.'),
        'bookmark?': type('string | number.integer').describe(
          'If retrieving another page, the bookmark from the previous request must be supplied.',
        ),
        'limit?': type('number.integer').describe(
          'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
        ),
        'sort?': type({
          'order?': type("'ascending' | 'descending'").describe(
            'The order of the sort, by default this is ascending.',
          ),
          'column?': type('string').describe(
            'The name of the column by which the rows will be sorted.',
          ),
          'type?': type("'string' | 'number'").describe(
            'Defines whether the column should be treated as a string or as numbers when sorting.',
          ),
        }).describe('A set of parameters describing the sort behaviour of the search.'),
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
    .input(type({ tableId: type('string') }))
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
      type({
        tableId: type('string'),
        name: type('string').describe('The name of the table.'),
        'primaryDisplay?': type('string').describe(
          'The name of the column which should be used in relationship tags when relating to this table.',
        ),
        schema: type({
          '[string]': type(
            type(
              type({
                'type?': type("'link'").describe('A relationship column.'),
                'constraints?': type({
                  'type?': 'string',
                  'presence?': type(
                    type('boolean').describe('Defines whether the column is required or not.'),
                  ).or(
                    type({
                      'allowEmpty?': type('boolean').describe(
                        'Defines whether the value is allowed to be empty or not.',
                      ),
                    }).describe('Defines whether the column is required or not.'),
                  ),
                  'inclusion?': type('unknown[]').describe(
                    'Defines the valid values for this column.',
                  ),
                }).describe(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
                'name?': type('string').describe('The name of the column.'),
                'autocolumn?': type('boolean').describe(
                  'Defines whether the column is automatically generated.',
                ),
                'width?': type('number').describe(
                  'Defines the width of the column in the data UI.',
                ),
                'fieldName?': type('string').describe(
                  'The name of the column which a relationship column is related to in another table.',
                ),
                'tableId?': type('string').describe(
                  'The ID of the table which a relationship column is related to.',
                ),
                'relationshipType?': type(
                  "'one-to-many' | 'many-to-one' | 'many-to-many'",
                ).describe('Defines the type of relationship that this column will be used for.'),
                'through?': type('string').describe(
                  'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                ),
                'foreignKey?': type('string').describe(
                  'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                ),
                'throughFrom?': type('string').describe(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                ),
                'throughTo?': type('string').describe(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                ),
              }),
            ).or(
              type({
                'type?': type("'formula'").describe('A formula column.'),
                'constraints?': type({
                  'type?': 'string',
                  'presence?': type(
                    type('boolean').describe('Defines whether the column is required or not.'),
                  ).or(
                    type({
                      'allowEmpty?': type('boolean').describe(
                        'Defines whether the value is allowed to be empty or not.',
                      ),
                    }).describe('Defines whether the column is required or not.'),
                  ),
                  'inclusion?': type('unknown[]').describe(
                    'Defines the valid values for this column.',
                  ),
                }).describe(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
                'name?': type('string').describe('The name of the column.'),
                'autocolumn?': type('boolean').describe(
                  'Defines whether the column is automatically generated.',
                ),
                'width?': type('number').describe(
                  'Defines the width of the column in the data UI.',
                ),
                'formula?': type('string').describe(
                  'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                ),
                'formulaType?': type("'static' | 'dynamic'").describe(
                  'Defines whether this is a static or dynamic formula.',
                ),
              }),
            ),
          ).or(
            type({
              'type?': type
                .enumerated(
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
                )
                .describe(
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
                ),
              'constraints?': type({
                'type?': 'string',
                'presence?': type(
                  type('boolean').describe('Defines whether the column is required or not.'),
                ).or(
                  type({
                    'allowEmpty?': type('boolean').describe(
                      'Defines whether the value is allowed to be empty or not.',
                    ),
                  }).describe('Defines whether the column is required or not.'),
                ),
                'inclusion?': type('unknown[]').describe(
                  'Defines the valid values for this column.',
                ),
              }).describe(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
              'name?': type('string').describe('The name of the column.'),
              'autocolumn?': type('boolean').describe(
                'Defines whether the column is automatically generated.',
              ),
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
            }),
          ),
        }),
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
    .input(type({ tableId: type('string') }))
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
    .input(type({ userId: type('string') }))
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
      type({
        userId: type('string'),
        email: type('string').describe('The email address of the user, this must be unique.'),
        'password?': type('string').describe(
          'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
        ),
        'status?': type("'active'").describe('The status of the user, if they are active.'),
        'firstName?': type('string').describe('The first name of the user'),
        'lastName?': type('string').describe('The last name of the user'),
        'forceResetPassword?': type('boolean').describe(
          'If set to true forces the user to reset their password on first login.',
        ),
        'builder?': type({
          'global?': type('boolean').describe(
            'If set to true the user will be able to build any app in the system.',
          ),
        }).describe(
          'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
        ),
        'admin?': type({
          'global?': type('boolean').describe(
            'If set to true the user will be able to administrate the system.',
          ),
        }).describe(
          'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
        ),
        'roles?': type({
          '[string]': type('string').describe(
            'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
          ),
        }).describe(
          'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
        ),
        'userGroups?': type(type('string').and(/^gr_/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
          ),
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
    .input(type({ userId: type('string') }))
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
    .input(type({ viewId: type('string') }))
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
      type({
        viewId: type('string'),
        name: type('string').describe('The name of the view.'),
        tableId: type('string').describe('The ID of the table this view is based on.'),
        'type?': type("'calculation'").describe(
          'The type of view - standard (empty value) or calculation.',
        ),
        'primaryDisplay?': type('string').describe(
          'A column used to display rows from this view - usually used when rendered in tables.',
        ),
        'query?': type({
          'logicalOperator?': type("'all' | 'any'").describe(
            'When using groups this defines whether all of the filters must match, or only one of them.',
          ),
          'onEmptyFilter?': type("'all' | 'none'").describe(
            'If no filters match, should the view return all rows, or no rows.',
          ),
          'groups?': type(
            type({
              'logicalOperator?': type("'all' | 'any'").describe(
                'When using groups this defines whether all of the filters must match, or only one of them.',
              ),
              'filters?': type(
                type({
                  'operator?': type(
                    "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                  ).describe('The type of search operation which is being performed.'),
                  'field?': type('string').describe(
                    'The field in the view to perform the search on.',
                  ),
                  'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                    .or('unknown[]')
                    .describe(
                      'The value to search for - the type will depend on the operator in use.',
                    ),
                }),
              )
                .array()
                .describe('A list of filters to apply'),
              'groups?': type(
                type({
                  'logicalOperator?': type("'all' | 'any'").describe(
                    'When using groups this defines whether all of the filters must match, or only one of them.',
                  ),
                  'filters?': type(
                    type({
                      'operator?': type(
                        "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                      ).describe('The type of search operation which is being performed.'),
                      'field?': type('string').describe(
                        'The field in the view to perform the search on.',
                      ),
                      'value?': type(
                        type(type(type('string').or('number')).or('boolean')).or(type({})),
                      )
                        .or('unknown[]')
                        .describe(
                          'The value to search for - the type will depend on the operator in use.',
                        ),
                    }),
                  )
                    .array()
                    .describe('A list of filters to apply'),
                }),
              )
                .array()
                .describe('A grouping of filters to be applied.'),
            }),
          )
            .array()
            .describe('A grouping of filters to be applied.'),
        }).describe('Search parameters for view'),
        'sort?': type(
          type({
            field: type('string').describe('The field from the table/view schema to sort on.'),
            'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
            'type?': type("'string' | 'number'").describe(
              'The type of sort to perform (by number, or by alphabetically).',
            ),
          }),
        ).or(
          type(
            type({
              field: type('string').describe('The field from the table/view schema to sort on.'),
              'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
              'type?': type("'string' | 'number'").describe(
                'The type of sort to perform (by number, or by alphabetically).',
              ),
            }),
          ).array(),
        ),
        schema: type({
          '[string]': type(
            type({
              'visible?': type('boolean').describe(
                'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
              ),
              'readonly?': type('boolean').describe(
                "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
              ),
              'order?': type('number.integer').describe(
                'A number defining where the column shows up in tables, lowest being first.',
              ),
              'width?': type('number.integer').describe(
                'A width for the column, defined in pixels - this affects rendering in tables.',
              ),
              'column?': type(type({ 'readonly?': 'boolean' }))
                .array()
                .describe(
                  'If this is a relationship column, we can set the columns we wish to include',
                ),
            }),
          ).or(
            type({
              'calculationType?': type("'sum' | 'avg' | 'count' | 'min' | 'max'").describe(
                'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
              ),
              'field?': type('string').describe(
                'The field from the table to perform the calculation on.',
              ),
              'distinct?': type('boolean').describe(
                'Can be used in tandem with the count calculation type, to count unique entries.',
              ),
            }),
          ),
        }),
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
    .input(type({ viewId: type('string') }))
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
      type({
        viewId: type('string'),
        query: type({
          'allOr?': type('boolean').describe(
            'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
          ),
          'string?': type({
            '[string]': type('string').describe('The value to search for in the column.'),
          }).describe(
            'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
          ),
          'fuzzy?': type({}).describe(
            "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
          ),
          'range?': type({}).describe(
            'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
          ),
          'equal?': type({}).describe(
            'Searches for rows that have a column value that is exactly the value set.',
          ),
          'notEqual?': type({}).describe(
            'Searches for any row which does not contain the specified column value.',
          ),
          'empty?': type({}).describe(
            'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
          ),
          'notEmpty?': type({}).describe('Searches for rows which have the specified column.'),
          'oneOf?': type({}).describe(
            'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
          ),
          'contains?': type({}).describe(
            'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
          ),
          'notContains?': type({}).describe(
            'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
          ),
          'containsAny?': type({}).describe(
            'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
          ),
        }),
        'paginate?': type('boolean').describe('Enables pagination, by default this is disabled.'),
        'bookmark?': type('string | number.integer').describe(
          'If retrieving another page, the bookmark from the previous request must be supplied.',
        ),
        'limit?': type('number.integer').describe(
          'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
        ),
        'sort?': type({
          'order?': type("'ascending' | 'descending'").describe(
            'The order of the sort, by default this is ascending.',
          ),
          'column?': type('string').describe(
            'The name of the column by which the rows will be sorted.',
          ),
          'type?': type("'string' | 'number'").describe(
            'Defines whether the column should be treated as a string or as numbers when sorting.',
          ),
        }).describe('A set of parameters describing the sort behaviour of the search.'),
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
    .input(type({ workspaceId: type('string') }))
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
      type({
        workspaceId: type('string'),
        name: type('string').describe('The name of the app.'),
        'url?': type('string').describe(
          'The URL by which the app is accessed, this must be URL encoded.',
        ),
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
    .input(type({ workspaceId: type('string') }))
    .output(WorkspaceOutputSchema),
  postWorkspacesWorkspaceIdPublish: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspaceId}/publish',
      tags: ['workspaces'],
      summary: 'Publish a workspace',
      successDescription: 'Returns the deployment object.',
    })
    .input(type({ workspaceId: type('string') }))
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
    .input(type({ workspaceId: type('string') })),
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
    .input(type({ workspaceId: type('string') })),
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
      type({
        workspaceId: type('string'),
        encryptPassword: type('string').describe(
          'An optional password used to encrypt the export.',
        ),
        excludeRows: type('boolean').describe(
          'Set whether the internal table rows should be excluded from the export.',
        ),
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
    .input(type({ workspaceId: type('string') }))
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
