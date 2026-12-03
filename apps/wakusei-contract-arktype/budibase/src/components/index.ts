import { type } from 'arktype'

export const ApplicationSchema = type({
  name: type('string').describe('The name of the app.'),
  'url?': type('string').describe(
    'The URL by which the app is accessed, this must be URL encoded.',
  ),
})

export type ApplicationSchema = typeof ApplicationSchema.infer

export const WorkspaceSchema = type({
  name: type('string').describe('The name of the app.'),
  'url?': type('string').describe(
    'The URL by which the app is accessed, this must be URL encoded.',
  ),
})

export type WorkspaceSchema = typeof WorkspaceSchema.infer

export const ApplicationOutputSchema = type({
  data: type({
    name: type('string').describe('The name of the app.'),
    url: type('string').describe('The URL by which the app is accessed, this must be URL encoded.'),
    _id: type('string').describe('The ID of the app.'),
    status: type("'development' | 'published'").describe(
      'The status of the app, stating it if is the development or published version.',
    ),
    createdAt: type('string').describe(
      'States when the app was created, will be constant. Stored in ISO format.',
    ),
    updatedAt: type('string').describe(
      'States the last time the app was updated - stored in ISO format.',
    ),
    version: type('string').describe(
      'States the version of the Budibase client this app is currently based on.',
    ),
    'tenantId?': type('string').describe(
      'In a multi-tenant environment this will state the tenant this app is within.',
    ),
    'lockedBy?': type({}).describe('The user this app is currently being built by.'),
  }),
})

export type ApplicationOutputSchema = typeof ApplicationOutputSchema.infer

export const WorkspaceOutputSchema = type({
  data: type({
    name: type('string').describe('The name of the app.'),
    url: type('string').describe('The URL by which the app is accessed, this must be URL encoded.'),
    _id: type('string').describe('The ID of the app.'),
    status: type("'development' | 'published'").describe(
      'The status of the app, stating it if is the development or published version.',
    ),
    createdAt: type('string').describe(
      'States when the app was created, will be constant. Stored in ISO format.',
    ),
    updatedAt: type('string').describe(
      'States the last time the app was updated - stored in ISO format.',
    ),
    version: type('string').describe(
      'States the version of the Budibase client this app is currently based on.',
    ),
    'tenantId?': type('string').describe(
      'In a multi-tenant environment this will state the tenant this app is within.',
    ),
    'lockedBy?': type({}).describe('The user this app is currently being built by.'),
  }),
})

export type WorkspaceOutputSchema = typeof WorkspaceOutputSchema.infer

export const ApplicationSearchSchema = type({
  data: type(
    type({
      name: type('string').describe('The name of the app.'),
      url: type('string').describe(
        'The URL by which the app is accessed, this must be URL encoded.',
      ),
      _id: type('string').describe('The ID of the app.'),
      status: type("'development' | 'published'").describe(
        'The status of the app, stating it if is the development or published version.',
      ),
      createdAt: type('string').describe(
        'States when the app was created, will be constant. Stored in ISO format.',
      ),
      updatedAt: type('string').describe(
        'States the last time the app was updated - stored in ISO format.',
      ),
      version: type('string').describe(
        'States the version of the Budibase client this app is currently based on.',
      ),
      'tenantId?': type('string').describe(
        'In a multi-tenant environment this will state the tenant this app is within.',
      ),
      'lockedBy?': type({}).describe('The user this app is currently being built by.'),
    }),
  ).array(),
})

export type ApplicationSearchSchema = typeof ApplicationSearchSchema.infer

export const WorkspaceSearchSchema = type({
  data: type(
    type({
      name: type('string').describe('The name of the app.'),
      url: type('string').describe(
        'The URL by which the app is accessed, this must be URL encoded.',
      ),
      _id: type('string').describe('The ID of the app.'),
      status: type("'development' | 'published'").describe(
        'The status of the app, stating it if is the development or published version.',
      ),
      createdAt: type('string').describe(
        'States when the app was created, will be constant. Stored in ISO format.',
      ),
      updatedAt: type('string').describe(
        'States the last time the app was updated - stored in ISO format.',
      ),
      version: type('string').describe(
        'States the version of the Budibase client this app is currently based on.',
      ),
      'tenantId?': type('string').describe(
        'In a multi-tenant environment this will state the tenant this app is within.',
      ),
      'lockedBy?': type({}).describe('The user this app is currently being built by.'),
    }),
  ).array(),
})

export type WorkspaceSearchSchema = typeof WorkspaceSearchSchema.infer

export const DeploymentOutputSchema = type({
  data: type({
    _id: type('string').describe('The ID of the app.'),
    status: type("'SUCCESS' | 'FAILURE'").describe(
      'Status of the deployment, whether it succeeded or failed',
    ),
    appUrl: type('string').describe('The URL of the published app'),
  }),
})

export type DeploymentOutputSchema = typeof DeploymentOutputSchema.infer

export const AppExportSchema = type({
  encryptPassword: type('string').describe('An optional password used to encrypt the export.'),
  excludeRows: type('boolean').describe(
    'Set whether the internal table rows should be excluded from the export.',
  ),
})

export type AppExportSchema = typeof AppExportSchema.infer

export const WorkspaceExportSchema = type({
  encryptPassword: type('string').describe('An optional password used to encrypt the export.'),
  excludeRows: type('boolean').describe(
    'Set whether the internal table rows should be excluded from the export.',
  ),
})

export type WorkspaceExportSchema = typeof WorkspaceExportSchema.infer

export const RowSchema = type({
  '[string]': type('unknown').describe(
    'Key value properties of any type, depending on the table schema.',
  ),
}).describe('The row to be created/updated, based on the table schema.')

export type RowSchema = typeof RowSchema.infer

export const SearchOutputSchema = type({
  data: type(type({}))
    .array()
    .describe(
      'An array of rows, these will each contain an _id field which can be used to update or delete them.',
    ),
  'bookmark?': type('string | number.integer').describe(
    'If pagination in use, this should be provided.',
  ),
  'hasNextPage?': type('boolean').describe(
    'If pagination in use, this will determine if there is another page to fetch.',
  ),
})

export type SearchOutputSchema = typeof SearchOutputSchema.infer

export const RowOutputSchema = type({
  data: type({
    _id: type('string').describe('The ID of the row.'),
    tableId: type('string').describe('The ID of the table this row comes from.'),
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['_id', 'tableId'].includes(key) ||
          type('unknown')
            .describe('Key value properties of any type, depending on the table schema.')
            .allows(value),
      ),
    )
    .describe('The row to be created/updated, based on the table schema.'),
})

export type RowOutputSchema = typeof RowOutputSchema.infer

export const TableSchema = type({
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
            'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
          }).describe(
            'A constraint can be applied to the column which will be validated against when a row is saved.',
          ),
          'name?': type('string').describe('The name of the column.'),
          'autocolumn?': type('boolean').describe(
            'Defines whether the column is automatically generated.',
          ),
          'width?': type('number').describe('Defines the width of the column in the data UI.'),
          'fieldName?': type('string').describe(
            'The name of the column which a relationship column is related to in another table.',
          ),
          'tableId?': type('string').describe(
            'The ID of the table which a relationship column is related to.',
          ),
          'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
            'Defines the type of relationship that this column will be used for.',
          ),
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
            'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
          }).describe(
            'A constraint can be applied to the column which will be validated against when a row is saved.',
          ),
          'name?': type('string').describe('The name of the column.'),
          'autocolumn?': type('boolean').describe(
            'Defines whether the column is automatically generated.',
          ),
          'width?': type('number').describe('Defines the width of the column in the data UI.'),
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
          'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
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
}).describe('The table to be created/updated.')

export type TableSchema = typeof TableSchema.infer

export const TableOutputSchema = type({
  data: type({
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
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
            }).describe(
              'A constraint can be applied to the column which will be validated against when a row is saved.',
            ),
            'name?': type('string').describe('The name of the column.'),
            'autocolumn?': type('boolean').describe(
              'Defines whether the column is automatically generated.',
            ),
            'width?': type('number').describe('Defines the width of the column in the data UI.'),
            'fieldName?': type('string').describe(
              'The name of the column which a relationship column is related to in another table.',
            ),
            'tableId?': type('string').describe(
              'The ID of the table which a relationship column is related to.',
            ),
            'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
              'Defines the type of relationship that this column will be used for.',
            ),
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
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
            }).describe(
              'A constraint can be applied to the column which will be validated against when a row is saved.',
            ),
            'name?': type('string').describe('The name of the column.'),
            'autocolumn?': type('boolean').describe(
              'Defines whether the column is automatically generated.',
            ),
            'width?': type('number').describe('Defines the width of the column in the data UI.'),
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
            'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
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
    _id: type('string').describe('The ID of the table.'),
  }).describe('The table to be created/updated.'),
})

export type TableOutputSchema = typeof TableOutputSchema.infer

export const TableSearchSchema = type({
  data: type(
    type({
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
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
              'fieldName?': type('string').describe(
                'The name of the column which a relationship column is related to in another table.',
              ),
              'tableId?': type('string').describe(
                'The ID of the table which a relationship column is related to.',
              ),
              'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
                'Defines the type of relationship that this column will be used for.',
              ),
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
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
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
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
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
      _id: type('string').describe('The ID of the table.'),
    }).describe('The table to be created/updated.'),
  ).array(),
})

export type TableSearchSchema = typeof TableSearchSchema.infer

export const ExecuteQuerySchema = type({
  'parameters?': type({
    '[string]': type('unknown').describe(
      'Key value properties of any type, depending on the query output schema.',
    ),
  }).describe(
    'This contains the required parameters for the query, this depends on query type, setup and bindings.',
  ),
  'pagination?': type({
    'page?': type('string').describe('The page which has been returned from a previous query.'),
    'limit?': type('number').describe('The number of rows to return per page.'),
  }).describe(
    'For supported query types (currently on REST) pagination can be performed using these properties.',
  ),
}).describe('The parameters required for executing a query.')

export type ExecuteQuerySchema = typeof ExecuteQuerySchema.infer

export const ExecuteQueryOutputSchema = type({
  data: type(type({})).array().describe('The data response from the query.'),
  'extra?': type({
    'headers?': type({}).describe(
      'If carrying out a REST request, this will contain the response headers.',
    ),
    'raw?': type('string').describe('The raw query response, as a string.'),
  }).describe('Extra information that is not part of the main data, e.g. headers.'),
  'pagination?': type({}).describe(
    'If pagination is supported, this will contain the bookmark/anchor information for it.',
  ),
})

export type ExecuteQueryOutputSchema = typeof ExecuteQueryOutputSchema.infer

export const QuerySchema = type({
  _id: type('string').describe('The ID of the query.'),
  'datasourceId?': type('string').describe('The ID of the datasource the query belongs to.'),
  'parameters?': type('string[]').describe(
    'The bindings which are required to perform this query.',
  ),
  'fields?': type({}).describe(
    'The fields that are used to perform this query, e.g. the sql statement',
  ),
  'queryVerb?': type("'create' | 'read' | 'update' | 'delete'").describe(
    'The verb that describes this query.',
  ),
  name: type('string').describe('The name of the query.'),
  schema: type({}).describe('The schema of the data returned when the query is executed.'),
  'transformer?': type('string').describe(
    'The JavaScript transformer function, applied after the query responds with data.',
  ),
  'readable?': type('boolean').describe('Whether the query has readable data.'),
})

export type QuerySchema = typeof QuerySchema.infer

export const QuerySearchSchema = type({
  data: type(
    type({
      _id: type('string').describe('The ID of the query.'),
      'datasourceId?': type('string').describe('The ID of the datasource the query belongs to.'),
      'parameters?': type('string[]').describe(
        'The bindings which are required to perform this query.',
      ),
      'fields?': type({}).describe(
        'The fields that are used to perform this query, e.g. the sql statement',
      ),
      'queryVerb?': type("'create' | 'read' | 'update' | 'delete'").describe(
        'The verb that describes this query.',
      ),
      name: type('string').describe('The name of the query.'),
      schema: type({}).describe('The schema of the data returned when the query is executed.'),
      'transformer?': type('string').describe(
        'The JavaScript transformer function, applied after the query responds with data.',
      ),
      'readable?': type('boolean').describe('Whether the query has readable data.'),
    }),
  ).array(),
})

export type QuerySearchSchema = typeof QuerySearchSchema.infer

export const UserSchema = type({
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
})

export type UserSchema = typeof UserSchema.infer

export const UserOutputSchema = type({
  data: type({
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
      .describe('The IDs of the groups the user belongs to.'),
    _id: type('string').describe('The ID of the user.'),
  }),
})

export type UserOutputSchema = typeof UserOutputSchema.infer

export const UserSearchSchema = type({
  data: type(
    type({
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
        .describe('The IDs of the groups the user belongs to.'),
      _id: type('string').describe('The ID of the user.'),
    }),
  ).array(),
})

export type UserSearchSchema = typeof UserSearchSchema.infer

export const RowSearchSchema = type({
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
    'column?': type('string').describe('The name of the column by which the rows will be sorted.'),
    'type?': type("'string' | 'number'").describe(
      'Defines whether the column should be treated as a string or as numbers when sorting.',
    ),
  }).describe('A set of parameters describing the sort behaviour of the search.'),
})

export type RowSearchSchema = typeof RowSearchSchema.infer

export const NameSearchSchema = type({
  name: type('string').describe(
    'The name to be used when searching - this will be used in a case insensitive starts with match.',
  ),
})

export type NameSearchSchema = typeof NameSearchSchema.infer

export const RolesAssignSchema = type({
  'appBuilder?': type({
    appId: type('string').describe(
      'The app that the users should have app builder privileges granted for.',
    ),
  }).describe('Allow setting users to builders per app.'),
  'builder?': type('boolean').describe(
    'Add/remove global builder permissions from the list of users.',
  ),
  'admin?': type('boolean').describe('Add/remove global admin permissions from the list of users.'),
  'role?': type({
    roleId: type('string').describe('The role ID, such as BASIC, ADMIN or a custom role ID.'),
    appId: type('string').describe('The app that the role relates to.'),
  }).describe('Add/remove a per-app role, such as BASIC, ADMIN etc.'),
  userIds: type('string[]').describe(
    'The user IDs to be updated to add/remove the specified roles.',
  ),
})

export type RolesAssignSchema = typeof RolesAssignSchema.infer

export const RolesUnAssignSchema = type({
  'appBuilder?': type({
    appId: type('string').describe(
      'The app that the users should have app builder privileges granted for.',
    ),
  }).describe('Allow setting users to builders per app.'),
  'builder?': type('boolean').describe(
    'Add/remove global builder permissions from the list of users.',
  ),
  'admin?': type('boolean').describe('Add/remove global admin permissions from the list of users.'),
  'role?': type({
    roleId: type('string').describe('The role ID, such as BASIC, ADMIN or a custom role ID.'),
    appId: type('string').describe('The app that the role relates to.'),
  }).describe('Add/remove a per-app role, such as BASIC, ADMIN etc.'),
  userIds: type('string[]').describe(
    'The user IDs to be updated to add/remove the specified roles.',
  ),
})

export type RolesUnAssignSchema = typeof RolesUnAssignSchema.infer

export const RolesOutputSchema = type({
  data: type({ userIds: type('string[]').describe("The updated users' IDs") }),
})

export type RolesOutputSchema = typeof RolesOutputSchema.infer

export const ViewSchema = type({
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
            'field?': type('string').describe('The field in the view to perform the search on.'),
            'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
              .or('unknown[]')
              .describe('The value to search for - the type will depend on the operator in use.'),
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
                'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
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
          .describe('If this is a relationship column, we can set the columns we wish to include'),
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
}).describe('The view to be created/updated.')

export type ViewSchema = typeof ViewSchema.infer

export const ViewOutputSchema = type({
  data: type({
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
              'field?': type('string').describe('The field in the view to perform the search on.'),
              'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                .or('unknown[]')
                .describe('The value to search for - the type will depend on the operator in use.'),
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
                  'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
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
    id: type('string').describe('The ID of the view.'),
  }).describe('The view to be created/updated.'),
})

export type ViewOutputSchema = typeof ViewOutputSchema.infer

export const ViewSearchSchema = type({
  data: type(
    type({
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
      id: type('string').describe('The ID of the view.'),
    }).describe('The view to be created/updated.'),
  ).array(),
})

export type ViewSearchSchema = typeof ViewSearchSchema.infer

export const UserGroupListSchema = type({
  data: type(
    type({
      _id: type('string').describe("The group ID to use in a user's userGroups array."),
      name: type('string').describe("The group's name."),
      isDefault: type('boolean').describe(
        'Whether new users are automatically assigned to this group.',
      ),
      managedByScim: type('boolean').describe(
        'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
      ),
    }),
  ).array(),
})

export type UserGroupListSchema = typeof UserGroupListSchema.infer
