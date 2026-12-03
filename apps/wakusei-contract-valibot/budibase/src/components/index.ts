import * as v from 'valibot'

export const ApplicationSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the app.')),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL by which the app is accessed, this must be URL encoded.'),
    ),
  ),
})

export type ApplicationSchema = v.InferOutput<typeof ApplicationSchema>

export const WorkspaceSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the app.')),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL by which the app is accessed, this must be URL encoded.'),
    ),
  ),
})

export type WorkspaceSchema = v.InferOutput<typeof WorkspaceSchema>

export const ApplicationOutputSchema = v.object({
  data: v.object({
    name: v.pipe(v.string(), v.description('The name of the app.')),
    url: v.pipe(
      v.string(),
      v.description('The URL by which the app is accessed, this must be URL encoded.'),
    ),
    _id: v.pipe(v.string(), v.description('The ID of the app.')),
    status: v.pipe(
      v.picklist(['development', 'published']),
      v.description(
        'The status of the app, stating it if is the development or published version.',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('States when the app was created, will be constant. Stored in ISO format.'),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('States the last time the app was updated - stored in ISO format.'),
    ),
    version: v.pipe(
      v.string(),
      v.description('States the version of the Budibase client this app is currently based on.'),
    ),
    tenantId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'In a multi-tenant environment this will state the tenant this app is within.',
        ),
      ),
    ),
    lockedBy: v.optional(
      v.pipe(v.object({}), v.description('The user this app is currently being built by.')),
    ),
  }),
})

export type ApplicationOutputSchema = v.InferOutput<typeof ApplicationOutputSchema>

export const WorkspaceOutputSchema = v.object({
  data: v.object({
    name: v.pipe(v.string(), v.description('The name of the app.')),
    url: v.pipe(
      v.string(),
      v.description('The URL by which the app is accessed, this must be URL encoded.'),
    ),
    _id: v.pipe(v.string(), v.description('The ID of the app.')),
    status: v.pipe(
      v.picklist(['development', 'published']),
      v.description(
        'The status of the app, stating it if is the development or published version.',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('States when the app was created, will be constant. Stored in ISO format.'),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('States the last time the app was updated - stored in ISO format.'),
    ),
    version: v.pipe(
      v.string(),
      v.description('States the version of the Budibase client this app is currently based on.'),
    ),
    tenantId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'In a multi-tenant environment this will state the tenant this app is within.',
        ),
      ),
    ),
    lockedBy: v.optional(
      v.pipe(v.object({}), v.description('The user this app is currently being built by.')),
    ),
  }),
})

export type WorkspaceOutputSchema = v.InferOutput<typeof WorkspaceOutputSchema>

export const ApplicationSearchSchema = v.object({
  data: v.array(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the app.')),
      url: v.pipe(
        v.string(),
        v.description('The URL by which the app is accessed, this must be URL encoded.'),
      ),
      _id: v.pipe(v.string(), v.description('The ID of the app.')),
      status: v.pipe(
        v.picklist(['development', 'published']),
        v.description(
          'The status of the app, stating it if is the development or published version.',
        ),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('States when the app was created, will be constant. Stored in ISO format.'),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.description('States the last time the app was updated - stored in ISO format.'),
      ),
      version: v.pipe(
        v.string(),
        v.description('States the version of the Budibase client this app is currently based on.'),
      ),
      tenantId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'In a multi-tenant environment this will state the tenant this app is within.',
          ),
        ),
      ),
      lockedBy: v.optional(
        v.pipe(v.object({}), v.description('The user this app is currently being built by.')),
      ),
    }),
  ),
})

export type ApplicationSearchSchema = v.InferOutput<typeof ApplicationSearchSchema>

export const WorkspaceSearchSchema = v.object({
  data: v.array(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the app.')),
      url: v.pipe(
        v.string(),
        v.description('The URL by which the app is accessed, this must be URL encoded.'),
      ),
      _id: v.pipe(v.string(), v.description('The ID of the app.')),
      status: v.pipe(
        v.picklist(['development', 'published']),
        v.description(
          'The status of the app, stating it if is the development or published version.',
        ),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('States when the app was created, will be constant. Stored in ISO format.'),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.description('States the last time the app was updated - stored in ISO format.'),
      ),
      version: v.pipe(
        v.string(),
        v.description('States the version of the Budibase client this app is currently based on.'),
      ),
      tenantId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'In a multi-tenant environment this will state the tenant this app is within.',
          ),
        ),
      ),
      lockedBy: v.optional(
        v.pipe(v.object({}), v.description('The user this app is currently being built by.')),
      ),
    }),
  ),
})

export type WorkspaceSearchSchema = v.InferOutput<typeof WorkspaceSearchSchema>

export const DeploymentOutputSchema = v.object({
  data: v.object({
    _id: v.pipe(v.string(), v.description('The ID of the app.')),
    status: v.pipe(
      v.picklist(['SUCCESS', 'FAILURE']),
      v.description('Status of the deployment, whether it succeeded or failed'),
    ),
    appUrl: v.pipe(v.string(), v.description('The URL of the published app')),
  }),
})

export type DeploymentOutputSchema = v.InferOutput<typeof DeploymentOutputSchema>

export const AppExportSchema = v.object({
  encryptPassword: v.pipe(
    v.string(),
    v.description('An optional password used to encrypt the export.'),
  ),
  excludeRows: v.pipe(
    v.boolean(),
    v.description('Set whether the internal table rows should be excluded from the export.'),
  ),
})

export type AppExportSchema = v.InferOutput<typeof AppExportSchema>

export const WorkspaceExportSchema = v.object({
  encryptPassword: v.pipe(
    v.string(),
    v.description('An optional password used to encrypt the export.'),
  ),
  excludeRows: v.pipe(
    v.boolean(),
    v.description('Set whether the internal table rows should be excluded from the export.'),
  ),
})

export type WorkspaceExportSchema = v.InferOutput<typeof WorkspaceExportSchema>

export const RowSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.any(),
      v.description('Key value properties of any type, depending on the table schema.'),
    ),
  ),
  v.description('The row to be created/updated, based on the table schema.'),
)

export type RowSchema = v.InferOutput<typeof RowSchema>

export const SearchOutputSchema = v.object({
  data: v.pipe(
    v.array(v.object({})),
    v.description(
      'An array of rows, these will each contain an _id field which can be used to update or delete them.',
    ),
  ),
  bookmark: v.optional(
    v.pipe(
      v.union([v.string(), v.pipe(v.number(), v.integer())]),
      v.description('If pagination in use, this should be provided.'),
    ),
  ),
  hasNextPage: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If pagination in use, this will determine if there is another page to fetch.'),
    ),
  ),
})

export type SearchOutputSchema = v.InferOutput<typeof SearchOutputSchema>

export const RowOutputSchema = v.object({
  data: v.pipe(
    v.pipe(
      v.looseObject({
        _id: v.pipe(v.string(), v.description('The ID of the row.')),
        tableId: v.pipe(v.string(), v.description('The ID of the table this row comes from.')),
      }),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['_id', 'tableId'].includes(key) ||
            v.safeParse(
              v.pipe(
                v.any(),
                v.description('Key value properties of any type, depending on the table schema.'),
              ),
              value,
            ).success,
        ),
      ),
    ),
    v.description('The row to be created/updated, based on the table schema.'),
  ),
})

export type RowOutputSchema = v.InferOutput<typeof RowOutputSchema>

export const TableSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the table.')),
    primaryDisplay: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the column which should be used in relationship tags when relating to this table.',
        ),
      ),
    ),
    schema: v.record(
      v.string(),
      v.union([
        v.partial(
          v.object({
            type: v.pipe(v.literal('link'), v.description('A relationship column.')),
            constraints: v.pipe(
              v.partial(
                v.object({
                  type: v.string(),
                  presence: v.union([
                    v.pipe(
                      v.boolean(),
                      v.description('Defines whether the column is required or not.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          allowEmpty: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines whether the value is allowed to be empty or not.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Defines whether the column is required or not.'),
                    ),
                  ]),
                  inclusion: v.pipe(
                    v.array(v.any()),
                    v.description('Defines the valid values for this column.'),
                  ),
                }),
              ),
              v.description(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
            ),
            name: v.pipe(v.string(), v.description('The name of the column.')),
            autocolumn: v.pipe(
              v.boolean(),
              v.description('Defines whether the column is automatically generated.'),
            ),
            width: v.pipe(
              v.number(),
              v.description('Defines the width of the column in the data UI.'),
            ),
            fieldName: v.pipe(
              v.string(),
              v.description(
                'The name of the column which a relationship column is related to in another table.',
              ),
            ),
            tableId: v.pipe(
              v.string(),
              v.description('The ID of the table which a relationship column is related to.'),
            ),
            relationshipType: v.pipe(
              v.picklist(['one-to-many', 'many-to-one', 'many-to-many']),
              v.description('Defines the type of relationship that this column will be used for.'),
            ),
            through: v.pipe(
              v.string(),
              v.description(
                'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
              ),
            ),
            foreignKey: v.pipe(
              v.string(),
              v.description(
                'When using a SQL table that contains a one to many relationship this defines the foreign key.',
              ),
            ),
            throughFrom: v.pipe(
              v.string(),
              v.description(
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
              ),
            ),
            throughTo: v.pipe(
              v.string(),
              v.description(
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
              ),
            ),
          }),
        ),
        v.partial(
          v.object({
            type: v.pipe(v.literal('formula'), v.description('A formula column.')),
            constraints: v.pipe(
              v.partial(
                v.object({
                  type: v.string(),
                  presence: v.union([
                    v.pipe(
                      v.boolean(),
                      v.description('Defines whether the column is required or not.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          allowEmpty: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines whether the value is allowed to be empty or not.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Defines whether the column is required or not.'),
                    ),
                  ]),
                  inclusion: v.pipe(
                    v.array(v.any()),
                    v.description('Defines the valid values for this column.'),
                  ),
                }),
              ),
              v.description(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
            ),
            name: v.pipe(v.string(), v.description('The name of the column.')),
            autocolumn: v.pipe(
              v.boolean(),
              v.description('Defines whether the column is automatically generated.'),
            ),
            width: v.pipe(
              v.number(),
              v.description('Defines the width of the column in the data UI.'),
            ),
            formula: v.pipe(
              v.string(),
              v.description(
                'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
              ),
            ),
            formulaType: v.pipe(
              v.picklist(['static', 'dynamic']),
              v.description('Defines whether this is a static or dynamic formula.'),
            ),
          }),
        ),
        v.partial(
          v.object({
            type: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Defines the type of the column, most explain themselves, a link column is a relationship.',
              ),
            ),
            constraints: v.pipe(
              v.partial(
                v.object({
                  type: v.string(),
                  presence: v.union([
                    v.pipe(
                      v.boolean(),
                      v.description('Defines whether the column is required or not.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          allowEmpty: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines whether the value is allowed to be empty or not.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Defines whether the column is required or not.'),
                    ),
                  ]),
                  inclusion: v.pipe(
                    v.array(v.any()),
                    v.description('Defines the valid values for this column.'),
                  ),
                }),
              ),
              v.description(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
            ),
            name: v.pipe(v.string(), v.description('The name of the column.')),
            autocolumn: v.pipe(
              v.boolean(),
              v.description('Defines whether the column is automatically generated.'),
            ),
            width: v.pipe(
              v.number(),
              v.description('Defines the width of the column in the data UI.'),
            ),
          }),
        ),
      ]),
    ),
  }),
  v.description('The table to be created/updated.'),
)

export type TableSchema = v.InferOutput<typeof TableSchema>

export const TableOutputSchema = v.object({
  data: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the table.')),
      primaryDisplay: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the column which should be used in relationship tags when relating to this table.',
          ),
        ),
      ),
      schema: v.record(
        v.string(),
        v.union([
          v.partial(
            v.object({
              type: v.pipe(v.literal('link'), v.description('A relationship column.')),
              constraints: v.pipe(
                v.partial(
                  v.object({
                    type: v.string(),
                    presence: v.union([
                      v.pipe(
                        v.boolean(),
                        v.description('Defines whether the column is required or not.'),
                      ),
                      v.pipe(
                        v.partial(
                          v.object({
                            allowEmpty: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines whether the value is allowed to be empty or not.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Defines whether the column is required or not.'),
                      ),
                    ]),
                    inclusion: v.pipe(
                      v.array(v.any()),
                      v.description('Defines the valid values for this column.'),
                    ),
                  }),
                ),
                v.description(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the column.')),
              autocolumn: v.pipe(
                v.boolean(),
                v.description('Defines whether the column is automatically generated.'),
              ),
              width: v.pipe(
                v.number(),
                v.description('Defines the width of the column in the data UI.'),
              ),
              fieldName: v.pipe(
                v.string(),
                v.description(
                  'The name of the column which a relationship column is related to in another table.',
                ),
              ),
              tableId: v.pipe(
                v.string(),
                v.description('The ID of the table which a relationship column is related to.'),
              ),
              relationshipType: v.pipe(
                v.picklist(['one-to-many', 'many-to-one', 'many-to-many']),
                v.description(
                  'Defines the type of relationship that this column will be used for.',
                ),
              ),
              through: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                ),
              ),
              foreignKey: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                ),
              ),
              throughFrom: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                ),
              ),
              throughTo: v.pipe(
                v.string(),
                v.description(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              type: v.pipe(v.literal('formula'), v.description('A formula column.')),
              constraints: v.pipe(
                v.partial(
                  v.object({
                    type: v.string(),
                    presence: v.union([
                      v.pipe(
                        v.boolean(),
                        v.description('Defines whether the column is required or not.'),
                      ),
                      v.pipe(
                        v.partial(
                          v.object({
                            allowEmpty: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines whether the value is allowed to be empty or not.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Defines whether the column is required or not.'),
                      ),
                    ]),
                    inclusion: v.pipe(
                      v.array(v.any()),
                      v.description('Defines the valid values for this column.'),
                    ),
                  }),
                ),
                v.description(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the column.')),
              autocolumn: v.pipe(
                v.boolean(),
                v.description('Defines whether the column is automatically generated.'),
              ),
              width: v.pipe(
                v.number(),
                v.description('Defines the width of the column in the data UI.'),
              ),
              formula: v.pipe(
                v.string(),
                v.description(
                  'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                ),
              ),
              formulaType: v.pipe(
                v.picklist(['static', 'dynamic']),
                v.description('Defines whether this is a static or dynamic formula.'),
              ),
            }),
          ),
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
                ),
              ),
              constraints: v.pipe(
                v.partial(
                  v.object({
                    type: v.string(),
                    presence: v.union([
                      v.pipe(
                        v.boolean(),
                        v.description('Defines whether the column is required or not.'),
                      ),
                      v.pipe(
                        v.partial(
                          v.object({
                            allowEmpty: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines whether the value is allowed to be empty or not.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Defines whether the column is required or not.'),
                      ),
                    ]),
                    inclusion: v.pipe(
                      v.array(v.any()),
                      v.description('Defines the valid values for this column.'),
                    ),
                  }),
                ),
                v.description(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the column.')),
              autocolumn: v.pipe(
                v.boolean(),
                v.description('Defines whether the column is automatically generated.'),
              ),
              width: v.pipe(
                v.number(),
                v.description('Defines the width of the column in the data UI.'),
              ),
            }),
          ),
        ]),
      ),
      _id: v.pipe(v.string(), v.description('The ID of the table.')),
    }),
    v.description('The table to be created/updated.'),
  ),
})

export type TableOutputSchema = v.InferOutput<typeof TableOutputSchema>

export const TableSearchSchema = v.object({
  data: v.array(
    v.pipe(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the table.')),
        primaryDisplay: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the column which should be used in relationship tags when relating to this table.',
            ),
          ),
        ),
        schema: v.record(
          v.string(),
          v.union([
            v.partial(
              v.object({
                type: v.pipe(v.literal('link'), v.description('A relationship column.')),
                constraints: v.pipe(
                  v.partial(
                    v.object({
                      type: v.string(),
                      presence: v.union([
                        v.pipe(
                          v.boolean(),
                          v.description('Defines whether the column is required or not.'),
                        ),
                        v.pipe(
                          v.partial(
                            v.object({
                              allowEmpty: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines whether the value is allowed to be empty or not.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Defines whether the column is required or not.'),
                        ),
                      ]),
                      inclusion: v.pipe(
                        v.array(v.any()),
                        v.description('Defines the valid values for this column.'),
                      ),
                    }),
                  ),
                  v.description(
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                  ),
                ),
                name: v.pipe(v.string(), v.description('The name of the column.')),
                autocolumn: v.pipe(
                  v.boolean(),
                  v.description('Defines whether the column is automatically generated.'),
                ),
                width: v.pipe(
                  v.number(),
                  v.description('Defines the width of the column in the data UI.'),
                ),
                fieldName: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the column which a relationship column is related to in another table.',
                  ),
                ),
                tableId: v.pipe(
                  v.string(),
                  v.description('The ID of the table which a relationship column is related to.'),
                ),
                relationshipType: v.pipe(
                  v.picklist(['one-to-many', 'many-to-one', 'many-to-many']),
                  v.description(
                    'Defines the type of relationship that this column will be used for.',
                  ),
                ),
                through: v.pipe(
                  v.string(),
                  v.description(
                    'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                  ),
                ),
                foreignKey: v.pipe(
                  v.string(),
                  v.description(
                    'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                  ),
                ),
                throughFrom: v.pipe(
                  v.string(),
                  v.description(
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                  ),
                ),
                throughTo: v.pipe(
                  v.string(),
                  v.description(
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                  ),
                ),
              }),
            ),
            v.partial(
              v.object({
                type: v.pipe(v.literal('formula'), v.description('A formula column.')),
                constraints: v.pipe(
                  v.partial(
                    v.object({
                      type: v.string(),
                      presence: v.union([
                        v.pipe(
                          v.boolean(),
                          v.description('Defines whether the column is required or not.'),
                        ),
                        v.pipe(
                          v.partial(
                            v.object({
                              allowEmpty: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines whether the value is allowed to be empty or not.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Defines whether the column is required or not.'),
                        ),
                      ]),
                      inclusion: v.pipe(
                        v.array(v.any()),
                        v.description('Defines the valid values for this column.'),
                      ),
                    }),
                  ),
                  v.description(
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                  ),
                ),
                name: v.pipe(v.string(), v.description('The name of the column.')),
                autocolumn: v.pipe(
                  v.boolean(),
                  v.description('Defines whether the column is automatically generated.'),
                ),
                width: v.pipe(
                  v.number(),
                  v.description('Defines the width of the column in the data UI.'),
                ),
                formula: v.pipe(
                  v.string(),
                  v.description(
                    'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                  ),
                ),
                formulaType: v.pipe(
                  v.picklist(['static', 'dynamic']),
                  v.description('Defines whether this is a static or dynamic formula.'),
                ),
              }),
            ),
            v.partial(
              v.object({
                type: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'Defines the type of the column, most explain themselves, a link column is a relationship.',
                  ),
                ),
                constraints: v.pipe(
                  v.partial(
                    v.object({
                      type: v.string(),
                      presence: v.union([
                        v.pipe(
                          v.boolean(),
                          v.description('Defines whether the column is required or not.'),
                        ),
                        v.pipe(
                          v.partial(
                            v.object({
                              allowEmpty: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines whether the value is allowed to be empty or not.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Defines whether the column is required or not.'),
                        ),
                      ]),
                      inclusion: v.pipe(
                        v.array(v.any()),
                        v.description('Defines the valid values for this column.'),
                      ),
                    }),
                  ),
                  v.description(
                    'A constraint can be applied to the column which will be validated against when a row is saved.',
                  ),
                ),
                name: v.pipe(v.string(), v.description('The name of the column.')),
                autocolumn: v.pipe(
                  v.boolean(),
                  v.description('Defines whether the column is automatically generated.'),
                ),
                width: v.pipe(
                  v.number(),
                  v.description('Defines the width of the column in the data UI.'),
                ),
              }),
            ),
          ]),
        ),
        _id: v.pipe(v.string(), v.description('The ID of the table.')),
      }),
      v.description('The table to be created/updated.'),
    ),
  ),
})

export type TableSearchSchema = v.InferOutput<typeof TableSearchSchema>

export const ExecuteQuerySchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description(
              'Key value properties of any type, depending on the query output schema.',
            ),
          ),
        ),
        v.description(
          'This contains the required parameters for the query, this depends on query type, setup and bindings.',
        ),
      ),
      pagination: v.pipe(
        v.partial(
          v.object({
            page: v.pipe(
              v.string(),
              v.description('The page which has been returned from a previous query.'),
            ),
            limit: v.pipe(v.number(), v.description('The number of rows to return per page.')),
          }),
        ),
        v.description(
          'For supported query types (currently on REST) pagination can be performed using these properties.',
        ),
      ),
    }),
  ),
  v.description('The parameters required for executing a query.'),
)

export type ExecuteQuerySchema = v.InferOutput<typeof ExecuteQuerySchema>

export const ExecuteQueryOutputSchema = v.object({
  data: v.pipe(v.array(v.object({})), v.description('The data response from the query.')),
  extra: v.optional(
    v.pipe(
      v.partial(
        v.object({
          headers: v.pipe(
            v.object({}),
            v.description(
              'If carrying out a REST request, this will contain the response headers.',
            ),
          ),
          raw: v.pipe(v.string(), v.description('The raw query response, as a string.')),
        }),
      ),
      v.description('Extra information that is not part of the main data, e.g. headers.'),
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'If pagination is supported, this will contain the bookmark/anchor information for it.',
      ),
    ),
  ),
})

export type ExecuteQueryOutputSchema = v.InferOutput<typeof ExecuteQueryOutputSchema>

export const QuerySchema = v.object({
  _id: v.pipe(v.string(), v.description('The ID of the query.')),
  datasourceId: v.optional(
    v.pipe(v.string(), v.description('The ID of the datasource the query belongs to.')),
  ),
  parameters: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The bindings which are required to perform this query.'),
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.object({}),
      v.description('The fields that are used to perform this query, e.g. the sql statement'),
    ),
  ),
  queryVerb: v.optional(
    v.pipe(
      v.picklist(['create', 'read', 'update', 'delete']),
      v.description('The verb that describes this query.'),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the query.')),
  schema: v.pipe(
    v.object({}),
    v.description('The schema of the data returned when the query is executed.'),
  ),
  transformer: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The JavaScript transformer function, applied after the query responds with data.',
      ),
    ),
  ),
  readable: v.optional(v.pipe(v.boolean(), v.description('Whether the query has readable data.'))),
})

export type QuerySchema = v.InferOutput<typeof QuerySchema>

export const QuerySearchSchema = v.object({
  data: v.array(
    v.object({
      _id: v.pipe(v.string(), v.description('The ID of the query.')),
      datasourceId: v.optional(
        v.pipe(v.string(), v.description('The ID of the datasource the query belongs to.')),
      ),
      parameters: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The bindings which are required to perform this query.'),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.object({}),
          v.description('The fields that are used to perform this query, e.g. the sql statement'),
        ),
      ),
      queryVerb: v.optional(
        v.pipe(
          v.picklist(['create', 'read', 'update', 'delete']),
          v.description('The verb that describes this query.'),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the query.')),
      schema: v.pipe(
        v.object({}),
        v.description('The schema of the data returned when the query is executed.'),
      ),
      transformer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The JavaScript transformer function, applied after the query responds with data.',
          ),
        ),
      ),
      readable: v.optional(
        v.pipe(v.boolean(), v.description('Whether the query has readable data.')),
      ),
    }),
  ),
})

export type QuerySearchSchema = v.InferOutput<typeof QuerySearchSchema>

export const UserSchema = v.object({
  email: v.pipe(v.string(), v.description('The email address of the user, this must be unique.')),
  password: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(v.literal('active'), v.description('The status of the user, if they are active.')),
  ),
  firstName: v.optional(v.pipe(v.string(), v.description('The first name of the user'))),
  lastName: v.optional(v.pipe(v.string(), v.description('The last name of the user'))),
  forceResetPassword: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If set to true forces the user to reset their password on first login.'),
    ),
  ),
  builder: v.optional(
    v.pipe(
      v.partial(
        v.object({
          global: v.pipe(
            v.boolean(),
            v.description('If set to true the user will be able to build any app in the system.'),
          ),
        }),
      ),
      v.description(
        'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
      ),
    ),
  ),
  admin: v.optional(
    v.pipe(
      v.partial(
        v.object({
          global: v.pipe(
            v.boolean(),
            v.description('If set to true the user will be able to administrate the system.'),
          ),
        }),
      ),
      v.description(
        'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
      ),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
          ),
        ),
      ),
      v.description(
        'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
      ),
    ),
  ),
  userGroups: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^gr_/))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
      ),
    ),
  ),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const UserOutputSchema = v.object({
  data: v.object({
    email: v.pipe(v.string(), v.description('The email address of the user, this must be unique.')),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(v.literal('active'), v.description('The status of the user, if they are active.')),
    ),
    firstName: v.optional(v.pipe(v.string(), v.description('The first name of the user'))),
    lastName: v.optional(v.pipe(v.string(), v.description('The last name of the user'))),
    forceResetPassword: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If set to true forces the user to reset their password on first login.'),
      ),
    ),
    builder: v.optional(
      v.pipe(
        v.partial(
          v.object({
            global: v.pipe(
              v.boolean(),
              v.description('If set to true the user will be able to build any app in the system.'),
            ),
          }),
        ),
        v.description(
          'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
        ),
      ),
    ),
    admin: v.optional(
      v.pipe(
        v.partial(
          v.object({
            global: v.pipe(
              v.boolean(),
              v.description('If set to true the user will be able to administrate the system.'),
            ),
          }),
        ),
        v.description(
          'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
        ),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
            ),
          ),
        ),
        v.description(
          'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
        ),
      ),
    ),
    userGroups: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^gr_/))),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The IDs of the groups the user belongs to.'),
      ),
    ),
    _id: v.pipe(v.string(), v.description('The ID of the user.')),
  }),
})

export type UserOutputSchema = v.InferOutput<typeof UserOutputSchema>

export const UserSearchSchema = v.object({
  data: v.array(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email address of the user, this must be unique.'),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(v.literal('active'), v.description('The status of the user, if they are active.')),
      ),
      firstName: v.optional(v.pipe(v.string(), v.description('The first name of the user'))),
      lastName: v.optional(v.pipe(v.string(), v.description('The last name of the user'))),
      forceResetPassword: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If set to true forces the user to reset their password on first login.'),
        ),
      ),
      builder: v.optional(
        v.pipe(
          v.partial(
            v.object({
              global: v.pipe(
                v.boolean(),
                v.description(
                  'If set to true the user will be able to build any app in the system.',
                ),
              ),
            }),
          ),
          v.description(
            'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
          ),
        ),
      ),
      admin: v.optional(
        v.pipe(
          v.partial(
            v.object({
              global: v.pipe(
                v.boolean(),
                v.description('If set to true the user will be able to administrate the system.'),
              ),
            }),
          ),
          v.description(
            'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
          ),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
              ),
            ),
          ),
          v.description(
            'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
          ),
        ),
      ),
      userGroups: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^gr_/))),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The IDs of the groups the user belongs to.'),
        ),
      ),
      _id: v.pipe(v.string(), v.description('The ID of the user.')),
    }),
  ),
})

export type UserSearchSchema = v.InferOutput<typeof UserSearchSchema>

export const RowSearchSchema = v.object({
  query: v.partial(
    v.object({
      allOr: v.pipe(
        v.boolean(),
        v.description(
          'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
        ),
      ),
      string: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.string(), v.description('The value to search for in the column.')),
        ),
        v.description(
          'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
        ),
        v.metadata({ examples: [{ columnName1: 'value', columnName2: 'value' }] }),
      ),
      fuzzy: v.pipe(
        v.object({}),
        v.description(
          "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
        ),
      ),
      range: v.pipe(
        v.object({}),
        v.description(
          'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
        ),
        v.metadata({ examples: [{ columnName1: { low: 10, high: 20 } }] }),
      ),
      equal: v.pipe(
        v.object({}),
        v.description('Searches for rows that have a column value that is exactly the value set.'),
      ),
      notEqual: v.pipe(
        v.object({}),
        v.description('Searches for any row which does not contain the specified column value.'),
      ),
      empty: v.pipe(
        v.object({}),
        v.description(
          'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
        ),
        v.metadata({ examples: [{ columnName1: '' }] }),
      ),
      notEmpty: v.pipe(
        v.object({}),
        v.description('Searches for rows which have the specified column.'),
      ),
      oneOf: v.pipe(
        v.object({}),
        v.description(
          'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
        ),
      ),
      contains: v.pipe(
        v.object({}),
        v.description(
          'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
        ),
        v.metadata({ examples: [{ arrayColumn: ['a', 'b'] }] }),
      ),
      notContains: v.pipe(
        v.object({}),
        v.description(
          'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
        ),
        v.metadata({ examples: [{ arrayColumn: ['a', 'b'] }] }),
      ),
      containsAny: v.pipe(
        v.object({}),
        v.description(
          'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
        ),
        v.metadata({ examples: [{ arrayColumn: ['a', 'b'] }] }),
      ),
    }),
  ),
  paginate: v.optional(
    v.pipe(v.boolean(), v.description('Enables pagination, by default this is disabled.')),
  ),
  bookmark: v.optional(
    v.pipe(
      v.union([v.string(), v.pipe(v.number(), v.integer())]),
      v.description(
        'If retrieving another page, the bookmark from the previous request must be supplied.',
      ),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
      ),
    ),
  ),
  sort: v.optional(
    v.pipe(
      v.partial(
        v.object({
          order: v.pipe(
            v.picklist(['ascending', 'descending']),
            v.description('The order of the sort, by default this is ascending.'),
          ),
          column: v.pipe(
            v.string(),
            v.description('The name of the column by which the rows will be sorted.'),
          ),
          type: v.pipe(
            v.picklist(['string', 'number']),
            v.description(
              'Defines whether the column should be treated as a string or as numbers when sorting.',
            ),
          ),
        }),
      ),
      v.description('A set of parameters describing the sort behaviour of the search.'),
    ),
  ),
})

export type RowSearchSchema = v.InferOutput<typeof RowSearchSchema>

export const NameSearchSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'The name to be used when searching - this will be used in a case insensitive starts with match.',
    ),
  ),
})

export type NameSearchSchema = v.InferOutput<typeof NameSearchSchema>

export const RolesAssignSchema = v.object({
  appBuilder: v.optional(
    v.pipe(
      v.object({
        appId: v.pipe(
          v.string(),
          v.description('The app that the users should have app builder privileges granted for.'),
        ),
      }),
      v.description('Allow setting users to builders per app.'),
    ),
  ),
  builder: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Add/remove global builder permissions from the list of users.'),
    ),
  ),
  admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Add/remove global admin permissions from the list of users.'),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.object({
        roleId: v.pipe(
          v.string(),
          v.description('The role ID, such as BASIC, ADMIN or a custom role ID.'),
        ),
        appId: v.pipe(v.string(), v.description('The app that the role relates to.')),
      }),
      v.description('Add/remove a per-app role, such as BASIC, ADMIN etc.'),
    ),
  ),
  userIds: v.pipe(
    v.array(v.string()),
    v.description('The user IDs to be updated to add/remove the specified roles.'),
  ),
})

export type RolesAssignSchema = v.InferOutput<typeof RolesAssignSchema>

export const RolesUnAssignSchema = v.object({
  appBuilder: v.optional(
    v.pipe(
      v.object({
        appId: v.pipe(
          v.string(),
          v.description('The app that the users should have app builder privileges granted for.'),
        ),
      }),
      v.description('Allow setting users to builders per app.'),
    ),
  ),
  builder: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Add/remove global builder permissions from the list of users.'),
    ),
  ),
  admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Add/remove global admin permissions from the list of users.'),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.object({
        roleId: v.pipe(
          v.string(),
          v.description('The role ID, such as BASIC, ADMIN or a custom role ID.'),
        ),
        appId: v.pipe(v.string(), v.description('The app that the role relates to.')),
      }),
      v.description('Add/remove a per-app role, such as BASIC, ADMIN etc.'),
    ),
  ),
  userIds: v.pipe(
    v.array(v.string()),
    v.description('The user IDs to be updated to add/remove the specified roles.'),
  ),
})

export type RolesUnAssignSchema = v.InferOutput<typeof RolesUnAssignSchema>

export const RolesOutputSchema = v.object({
  data: v.object({ userIds: v.pipe(v.array(v.string()), v.description("The updated users' IDs")) }),
})

export type RolesOutputSchema = v.InferOutput<typeof RolesOutputSchema>

export const ViewSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the view.')),
    tableId: v.pipe(v.string(), v.description('The ID of the table this view is based on.')),
    type: v.optional(
      v.pipe(
        v.literal('calculation'),
        v.description('The type of view - standard (empty value) or calculation.'),
      ),
    ),
    primaryDisplay: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A column used to display rows from this view - usually used when rendered in tables.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.partial(
          v.object({
            logicalOperator: v.pipe(
              v.picklist(['all', 'any']),
              v.description(
                'When using groups this defines whether all of the filters must match, or only one of them.',
              ),
            ),
            onEmptyFilter: v.pipe(
              v.picklist(['all', 'none']),
              v.description('If no filters match, should the view return all rows, or no rows.'),
            ),
            groups: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    logicalOperator: v.pipe(
                      v.picklist(['all', 'any']),
                      v.description(
                        'When using groups this defines whether all of the filters must match, or only one of them.',
                      ),
                    ),
                    filters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            operator: v.pipe(
                              v.picklist([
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
                              ]),
                              v.description(
                                'The type of search operation which is being performed.',
                              ),
                            ),
                            field: v.pipe(
                              v.string(),
                              v.description('The field in the view to perform the search on.'),
                            ),
                            value: v.pipe(
                              v.union([
                                v.string(),
                                v.number(),
                                v.boolean(),
                                v.object({}),
                                v.array(v.any()),
                              ]),
                              v.description(
                                'The value to search for - the type will depend on the operator in use.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('A list of filters to apply'),
                    ),
                    groups: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            logicalOperator: v.pipe(
                              v.picklist(['all', 'any']),
                              v.description(
                                'When using groups this defines whether all of the filters must match, or only one of them.',
                              ),
                            ),
                            filters: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    operator: v.pipe(
                                      v.picklist([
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
                                      ]),
                                      v.description(
                                        'The type of search operation which is being performed.',
                                      ),
                                    ),
                                    field: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The field in the view to perform the search on.',
                                      ),
                                    ),
                                    value: v.pipe(
                                      v.union([
                                        v.string(),
                                        v.number(),
                                        v.boolean(),
                                        v.object({}),
                                        v.array(v.any()),
                                      ]),
                                      v.description(
                                        'The value to search for - the type will depend on the operator in use.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('A list of filters to apply'),
                            ),
                          }),
                        ),
                      ),
                      v.description('A grouping of filters to be applied.'),
                    ),
                  }),
                ),
              ),
              v.description('A grouping of filters to be applied.'),
            ),
          }),
        ),
        v.description('Search parameters for view'),
      ),
    ),
    sort: v.optional(
      v.union([
        v.object({
          field: v.pipe(
            v.string(),
            v.description('The field from the table/view schema to sort on.'),
          ),
          order: v.optional(
            v.pipe(
              v.picklist(['ascending', 'descending']),
              v.description('The order in which to sort.'),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.picklist(['string', 'number']),
              v.description('The type of sort to perform (by number, or by alphabetically).'),
            ),
          ),
        }),
        v.array(
          v.object({
            field: v.pipe(
              v.string(),
              v.description('The field from the table/view schema to sort on.'),
            ),
            order: v.optional(
              v.pipe(
                v.picklist(['ascending', 'descending']),
                v.description('The order in which to sort.'),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.picklist(['string', 'number']),
                v.description('The type of sort to perform (by number, or by alphabetically).'),
              ),
            ),
          }),
        ),
      ]),
    ),
    schema: v.record(
      v.string(),
      v.union([
        v.partial(
          v.object({
            visible: v.pipe(
              v.boolean(),
              v.description(
                'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
              ),
            ),
            readonly: v.pipe(
              v.boolean(),
              v.description(
                "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
              ),
            ),
            order: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'A number defining where the column shows up in tables, lowest being first.',
              ),
            ),
            width: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'A width for the column, defined in pixels - this affects rendering in tables.',
              ),
            ),
            column: v.pipe(
              v.array(v.partial(v.object({ readonly: v.boolean() }))),
              v.description(
                'If this is a relationship column, we can set the columns we wish to include',
              ),
            ),
          }),
        ),
        v.partial(
          v.object({
            calculationType: v.pipe(
              v.picklist(['sum', 'avg', 'count', 'min', 'max']),
              v.description(
                'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
              ),
            ),
            field: v.pipe(
              v.string(),
              v.description('The field from the table to perform the calculation on.'),
            ),
            distinct: v.pipe(
              v.boolean(),
              v.description(
                'Can be used in tandem with the count calculation type, to count unique entries.',
              ),
            ),
          }),
        ),
      ]),
    ),
  }),
  v.description('The view to be created/updated.'),
)

export type ViewSchema = v.InferOutput<typeof ViewSchema>

export const ViewOutputSchema = v.object({
  data: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the view.')),
      tableId: v.pipe(v.string(), v.description('The ID of the table this view is based on.')),
      type: v.optional(
        v.pipe(
          v.literal('calculation'),
          v.description('The type of view - standard (empty value) or calculation.'),
        ),
      ),
      primaryDisplay: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A column used to display rows from this view - usually used when rendered in tables.',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.partial(
            v.object({
              logicalOperator: v.pipe(
                v.picklist(['all', 'any']),
                v.description(
                  'When using groups this defines whether all of the filters must match, or only one of them.',
                ),
              ),
              onEmptyFilter: v.pipe(
                v.picklist(['all', 'none']),
                v.description('If no filters match, should the view return all rows, or no rows.'),
              ),
              groups: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      logicalOperator: v.pipe(
                        v.picklist(['all', 'any']),
                        v.description(
                          'When using groups this defines whether all of the filters must match, or only one of them.',
                        ),
                      ),
                      filters: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              operator: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description(
                                  'The type of search operation which is being performed.',
                                ),
                              ),
                              field: v.pipe(
                                v.string(),
                                v.description('The field in the view to perform the search on.'),
                              ),
                              value: v.pipe(
                                v.union([
                                  v.string(),
                                  v.number(),
                                  v.boolean(),
                                  v.object({}),
                                  v.array(v.any()),
                                ]),
                                v.description(
                                  'The value to search for - the type will depend on the operator in use.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('A list of filters to apply'),
                      ),
                      groups: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              logicalOperator: v.pipe(
                                v.picklist(['all', 'any']),
                                v.description(
                                  'When using groups this defines whether all of the filters must match, or only one of them.',
                                ),
                              ),
                              filters: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      operator: v.pipe(
                                        v.picklist([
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
                                        ]),
                                        v.description(
                                          'The type of search operation which is being performed.',
                                        ),
                                      ),
                                      field: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The field in the view to perform the search on.',
                                        ),
                                      ),
                                      value: v.pipe(
                                        v.union([
                                          v.string(),
                                          v.number(),
                                          v.boolean(),
                                          v.object({}),
                                          v.array(v.any()),
                                        ]),
                                        v.description(
                                          'The value to search for - the type will depend on the operator in use.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('A list of filters to apply'),
                              ),
                            }),
                          ),
                        ),
                        v.description('A grouping of filters to be applied.'),
                      ),
                    }),
                  ),
                ),
                v.description('A grouping of filters to be applied.'),
              ),
            }),
          ),
          v.description('Search parameters for view'),
        ),
      ),
      sort: v.optional(
        v.union([
          v.object({
            field: v.pipe(
              v.string(),
              v.description('The field from the table/view schema to sort on.'),
            ),
            order: v.optional(
              v.pipe(
                v.picklist(['ascending', 'descending']),
                v.description('The order in which to sort.'),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.picklist(['string', 'number']),
                v.description('The type of sort to perform (by number, or by alphabetically).'),
              ),
            ),
          }),
          v.array(
            v.object({
              field: v.pipe(
                v.string(),
                v.description('The field from the table/view schema to sort on.'),
              ),
              order: v.optional(
                v.pipe(
                  v.picklist(['ascending', 'descending']),
                  v.description('The order in which to sort.'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.picklist(['string', 'number']),
                  v.description('The type of sort to perform (by number, or by alphabetically).'),
                ),
              ),
            }),
          ),
        ]),
      ),
      schema: v.record(
        v.string(),
        v.union([
          v.partial(
            v.object({
              visible: v.pipe(
                v.boolean(),
                v.description(
                  'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                ),
              ),
              readonly: v.pipe(
                v.boolean(),
                v.description(
                  "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                ),
              ),
              order: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A number defining where the column shows up in tables, lowest being first.',
                ),
              ),
              width: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A width for the column, defined in pixels - this affects rendering in tables.',
                ),
              ),
              column: v.pipe(
                v.array(v.partial(v.object({ readonly: v.boolean() }))),
                v.description(
                  'If this is a relationship column, we can set the columns we wish to include',
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              calculationType: v.pipe(
                v.picklist(['sum', 'avg', 'count', 'min', 'max']),
                v.description(
                  'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                ),
              ),
              field: v.pipe(
                v.string(),
                v.description('The field from the table to perform the calculation on.'),
              ),
              distinct: v.pipe(
                v.boolean(),
                v.description(
                  'Can be used in tandem with the count calculation type, to count unique entries.',
                ),
              ),
            }),
          ),
        ]),
      ),
      id: v.pipe(v.string(), v.description('The ID of the view.')),
    }),
    v.description('The view to be created/updated.'),
  ),
})

export type ViewOutputSchema = v.InferOutput<typeof ViewOutputSchema>

export const ViewSearchSchema = v.object({
  data: v.array(
    v.pipe(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the view.')),
        tableId: v.pipe(v.string(), v.description('The ID of the table this view is based on.')),
        type: v.optional(
          v.pipe(
            v.literal('calculation'),
            v.description('The type of view - standard (empty value) or calculation.'),
          ),
        ),
        primaryDisplay: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A column used to display rows from this view - usually used when rendered in tables.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.partial(
              v.object({
                logicalOperator: v.pipe(
                  v.picklist(['all', 'any']),
                  v.description(
                    'When using groups this defines whether all of the filters must match, or only one of them.',
                  ),
                ),
                onEmptyFilter: v.pipe(
                  v.picklist(['all', 'none']),
                  v.description(
                    'If no filters match, should the view return all rows, or no rows.',
                  ),
                ),
                groups: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        logicalOperator: v.pipe(
                          v.picklist(['all', 'any']),
                          v.description(
                            'When using groups this defines whether all of the filters must match, or only one of them.',
                          ),
                        ),
                        filters: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                operator: v.pipe(
                                  v.picklist([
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
                                  ]),
                                  v.description(
                                    'The type of search operation which is being performed.',
                                  ),
                                ),
                                field: v.pipe(
                                  v.string(),
                                  v.description('The field in the view to perform the search on.'),
                                ),
                                value: v.pipe(
                                  v.union([
                                    v.string(),
                                    v.number(),
                                    v.boolean(),
                                    v.object({}),
                                    v.array(v.any()),
                                  ]),
                                  v.description(
                                    'The value to search for - the type will depend on the operator in use.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('A list of filters to apply'),
                        ),
                        groups: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                logicalOperator: v.pipe(
                                  v.picklist(['all', 'any']),
                                  v.description(
                                    'When using groups this defines whether all of the filters must match, or only one of them.',
                                  ),
                                ),
                                filters: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        operator: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description(
                                            'The type of search operation which is being performed.',
                                          ),
                                        ),
                                        field: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The field in the view to perform the search on.',
                                          ),
                                        ),
                                        value: v.pipe(
                                          v.union([
                                            v.string(),
                                            v.number(),
                                            v.boolean(),
                                            v.object({}),
                                            v.array(v.any()),
                                          ]),
                                          v.description(
                                            'The value to search for - the type will depend on the operator in use.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description('A list of filters to apply'),
                                ),
                              }),
                            ),
                          ),
                          v.description('A grouping of filters to be applied.'),
                        ),
                      }),
                    ),
                  ),
                  v.description('A grouping of filters to be applied.'),
                ),
              }),
            ),
            v.description('Search parameters for view'),
          ),
        ),
        sort: v.optional(
          v.union([
            v.object({
              field: v.pipe(
                v.string(),
                v.description('The field from the table/view schema to sort on.'),
              ),
              order: v.optional(
                v.pipe(
                  v.picklist(['ascending', 'descending']),
                  v.description('The order in which to sort.'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.picklist(['string', 'number']),
                  v.description('The type of sort to perform (by number, or by alphabetically).'),
                ),
              ),
            }),
            v.array(
              v.object({
                field: v.pipe(
                  v.string(),
                  v.description('The field from the table/view schema to sort on.'),
                ),
                order: v.optional(
                  v.pipe(
                    v.picklist(['ascending', 'descending']),
                    v.description('The order in which to sort.'),
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.picklist(['string', 'number']),
                    v.description('The type of sort to perform (by number, or by alphabetically).'),
                  ),
                ),
              }),
            ),
          ]),
        ),
        schema: v.record(
          v.string(),
          v.union([
            v.partial(
              v.object({
                visible: v.pipe(
                  v.boolean(),
                  v.description(
                    'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                  ),
                ),
                readonly: v.pipe(
                  v.boolean(),
                  v.description(
                    "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                  ),
                ),
                order: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'A number defining where the column shows up in tables, lowest being first.',
                  ),
                ),
                width: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'A width for the column, defined in pixels - this affects rendering in tables.',
                  ),
                ),
                column: v.pipe(
                  v.array(v.partial(v.object({ readonly: v.boolean() }))),
                  v.description(
                    'If this is a relationship column, we can set the columns we wish to include',
                  ),
                ),
              }),
            ),
            v.partial(
              v.object({
                calculationType: v.pipe(
                  v.picklist(['sum', 'avg', 'count', 'min', 'max']),
                  v.description(
                    'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                  ),
                ),
                field: v.pipe(
                  v.string(),
                  v.description('The field from the table to perform the calculation on.'),
                ),
                distinct: v.pipe(
                  v.boolean(),
                  v.description(
                    'Can be used in tandem with the count calculation type, to count unique entries.',
                  ),
                ),
              }),
            ),
          ]),
        ),
        id: v.pipe(v.string(), v.description('The ID of the view.')),
      }),
      v.description('The view to be created/updated.'),
    ),
  ),
})

export type ViewSearchSchema = v.InferOutput<typeof ViewSearchSchema>

export const UserGroupListSchema = v.object({
  data: v.array(
    v.object({
      _id: v.pipe(v.string(), v.description("The group ID to use in a user's userGroups array.")),
      name: v.pipe(v.string(), v.description("The group's name.")),
      isDefault: v.pipe(
        v.boolean(),
        v.description('Whether new users are automatically assigned to this group.'),
      ),
      managedByScim: v.pipe(
        v.boolean(),
        v.description(
          'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
        ),
      ),
    }),
  ),
})

export type UserGroupListSchema = v.InferOutput<typeof UserGroupListSchema>
