import * as z from 'zod'

export const ApplicationSchema = z.object({
  name: z.string().meta({ description: 'The name of the app.' }),
  url: z
    .string()
    .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' })
    .exactOptional(),
})

export type ApplicationSchema = z.infer<typeof ApplicationSchema>

export const WorkspaceSchema = z.object({
  name: z.string().meta({ description: 'The name of the app.' }),
  url: z
    .string()
    .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' })
    .exactOptional(),
})

export type WorkspaceSchema = z.infer<typeof WorkspaceSchema>

export const ApplicationOutputSchema = z.object({
  data: z.object({
    name: z.string().meta({ description: 'The name of the app.' }),
    url: z
      .string()
      .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' }),
    _id: z.string().meta({ description: 'The ID of the app.' }),
    status: z
      .enum(['development', 'published'])
      .meta({
        description:
          'The status of the app, stating it if is the development or published version.',
      }),
    createdAt: z
      .string()
      .meta({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
    updatedAt: z
      .string()
      .meta({ description: 'States the last time the app was updated - stored in ISO format.' }),
    version: z
      .string()
      .meta({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
    tenantId: z
      .string()
      .meta({
        description: 'In a multi-tenant environment this will state the tenant this app is within.',
      })
      .exactOptional(),
    lockedBy: z
      .object({})
      .meta({ description: 'The user this app is currently being built by.' })
      .exactOptional(),
  }),
})

export type ApplicationOutputSchema = z.infer<typeof ApplicationOutputSchema>

export const WorkspaceOutputSchema = z.object({
  data: z.object({
    name: z.string().meta({ description: 'The name of the app.' }),
    url: z
      .string()
      .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' }),
    _id: z.string().meta({ description: 'The ID of the app.' }),
    status: z
      .enum(['development', 'published'])
      .meta({
        description:
          'The status of the app, stating it if is the development or published version.',
      }),
    createdAt: z
      .string()
      .meta({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
    updatedAt: z
      .string()
      .meta({ description: 'States the last time the app was updated - stored in ISO format.' }),
    version: z
      .string()
      .meta({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
    tenantId: z
      .string()
      .meta({
        description: 'In a multi-tenant environment this will state the tenant this app is within.',
      })
      .exactOptional(),
    lockedBy: z
      .object({})
      .meta({ description: 'The user this app is currently being built by.' })
      .exactOptional(),
  }),
})

export type WorkspaceOutputSchema = z.infer<typeof WorkspaceOutputSchema>

export const ApplicationSearchSchema = z.object({
  data: z.array(
    z.object({
      name: z.string().meta({ description: 'The name of the app.' }),
      url: z
        .string()
        .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' }),
      _id: z.string().meta({ description: 'The ID of the app.' }),
      status: z
        .enum(['development', 'published'])
        .meta({
          description:
            'The status of the app, stating it if is the development or published version.',
        }),
      createdAt: z
        .string()
        .meta({
          description: 'States when the app was created, will be constant. Stored in ISO format.',
        }),
      updatedAt: z
        .string()
        .meta({ description: 'States the last time the app was updated - stored in ISO format.' }),
      version: z
        .string()
        .meta({
          description: 'States the version of the Budibase client this app is currently based on.',
        }),
      tenantId: z
        .string()
        .meta({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        })
        .exactOptional(),
      lockedBy: z
        .object({})
        .meta({ description: 'The user this app is currently being built by.' })
        .exactOptional(),
    }),
  ),
})

export type ApplicationSearchSchema = z.infer<typeof ApplicationSearchSchema>

export const WorkspaceSearchSchema = z.object({
  data: z.array(
    z.object({
      name: z.string().meta({ description: 'The name of the app.' }),
      url: z
        .string()
        .meta({ description: 'The URL by which the app is accessed, this must be URL encoded.' }),
      _id: z.string().meta({ description: 'The ID of the app.' }),
      status: z
        .enum(['development', 'published'])
        .meta({
          description:
            'The status of the app, stating it if is the development or published version.',
        }),
      createdAt: z
        .string()
        .meta({
          description: 'States when the app was created, will be constant. Stored in ISO format.',
        }),
      updatedAt: z
        .string()
        .meta({ description: 'States the last time the app was updated - stored in ISO format.' }),
      version: z
        .string()
        .meta({
          description: 'States the version of the Budibase client this app is currently based on.',
        }),
      tenantId: z
        .string()
        .meta({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        })
        .exactOptional(),
      lockedBy: z
        .object({})
        .meta({ description: 'The user this app is currently being built by.' })
        .exactOptional(),
    }),
  ),
})

export type WorkspaceSearchSchema = z.infer<typeof WorkspaceSearchSchema>

export const DeploymentOutputSchema = z.object({
  data: z.object({
    _id: z.string().meta({ description: 'The ID of the app.' }),
    status: z
      .enum(['SUCCESS', 'FAILURE'])
      .meta({ description: 'Status of the deployment, whether it succeeded or failed' }),
    appUrl: z.string().meta({ description: 'The URL of the published app' }),
  }),
})

export type DeploymentOutputSchema = z.infer<typeof DeploymentOutputSchema>

export const AppExportSchema = z.object({
  encryptPassword: z
    .string()
    .meta({ description: 'An optional password used to encrypt the export.' }),
  excludeRows: z
    .boolean()
    .meta({
      description: 'Set whether the internal table rows should be excluded from the export.',
    }),
})

export type AppExportSchema = z.infer<typeof AppExportSchema>

export const WorkspaceExportSchema = z.object({
  encryptPassword: z
    .string()
    .meta({ description: 'An optional password used to encrypt the export.' }),
  excludeRows: z
    .boolean()
    .meta({
      description: 'Set whether the internal table rows should be excluded from the export.',
    }),
})

export type WorkspaceExportSchema = z.infer<typeof WorkspaceExportSchema>

export const RowSchema = z
  .record(
    z.string(),
    z
      .any()
      .meta({ description: 'Key value properties of any type, depending on the table schema.' }),
  )
  .meta({ description: 'The row to be created/updated, based on the table schema.' })

export type RowSchema = z.infer<typeof RowSchema>

export const SearchOutputSchema = z.object({
  data: z
    .array(z.object({}))
    .meta({
      description:
        'An array of rows, these will each contain an _id field which can be used to update or delete them.',
    }),
  bookmark: z
    .xor([z.string(), z.int()])
    .meta({ description: 'If pagination in use, this should be provided.' })
    .exactOptional(),
  hasNextPage: z
    .boolean()
    .meta({
      description: 'If pagination in use, this will determine if there is another page to fetch.',
    })
    .exactOptional(),
})

export type SearchOutputSchema = z.infer<typeof SearchOutputSchema>

export const RowOutputSchema = z.object({
  data: z
    .looseObject({
      _id: z.string().meta({ description: 'The ID of the row.' }),
      tableId: z.string().meta({ description: 'The ID of the table this row comes from.' }),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['_id', 'tableId'].includes(key) ||
          z
            .any()
            .meta({
              description: 'Key value properties of any type, depending on the table schema.',
            })
            .safeParse(value).success,
      ),
    )
    .meta({ description: 'The row to be created/updated, based on the table schema.' }),
})

export type RowOutputSchema = z.infer<typeof RowOutputSchema>

export const TableSchema = z
  .object({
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
          type: z.literal('link').meta({ description: 'A relationship column.' }).exactOptional(),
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
                          description: 'Defines whether the value is allowed to be empty or not.',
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
            .meta({ description: 'The ID of the table which a relationship column is related to.' })
            .exactOptional(),
          relationshipType: z
            .enum(['one-to-many', 'many-to-one', 'many-to-many'])
            .meta({
              description: 'Defines the type of relationship that this column will be used for.',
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
                          description: 'Defines whether the value is allowed to be empty or not.',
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
                          description: 'Defines whether the value is allowed to be empty or not.',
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
  })
  .meta({ description: 'The table to be created/updated.' })

export type TableSchema = z.infer<typeof TableSchema>

export const TableOutputSchema = z.object({
  data: z
    .object({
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
            type: z.literal('link').meta({ description: 'A relationship column.' }).exactOptional(),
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
                            description: 'Defines whether the value is allowed to be empty or not.',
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
                description: 'Defines the type of relationship that this column will be used for.',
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
                            description: 'Defines whether the value is allowed to be empty or not.',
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
                            description: 'Defines whether the value is allowed to be empty or not.',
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
      _id: z.string().meta({ description: 'The ID of the table.' }),
    })
    .meta({ description: 'The table to be created/updated.' }),
})

export type TableOutputSchema = z.infer<typeof TableOutputSchema>

export const TableSearchSchema = z.object({
  data: z.array(
    z
      .object({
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
        _id: z.string().meta({ description: 'The ID of the table.' }),
      })
      .meta({ description: 'The table to be created/updated.' }),
  ),
})

export type TableSearchSchema = z.infer<typeof TableSearchSchema>

export const ExecuteQuerySchema = z
  .object({
    parameters: z
      .record(
        z.string(),
        z
          .any()
          .meta({
            description: 'Key value properties of any type, depending on the query output schema.',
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
  })
  .meta({ description: 'The parameters required for executing a query.' })

export type ExecuteQuerySchema = z.infer<typeof ExecuteQuerySchema>

export const ExecuteQueryOutputSchema = z.object({
  data: z.array(z.object({})).meta({ description: 'The data response from the query.' }),
  extra: z
    .object({
      headers: z
        .object({})
        .meta({
          description: 'If carrying out a REST request, this will contain the response headers.',
        })
        .exactOptional(),
      raw: z.string().meta({ description: 'The raw query response, as a string.' }).exactOptional(),
    })
    .meta({ description: 'Extra information that is not part of the main data, e.g. headers.' })
    .exactOptional(),
  pagination: z
    .object({})
    .meta({
      description:
        'If pagination is supported, this will contain the bookmark/anchor information for it.',
    })
    .exactOptional(),
})

export type ExecuteQueryOutputSchema = z.infer<typeof ExecuteQueryOutputSchema>

export const QuerySchema = z.object({
  _id: z.string().meta({ description: 'The ID of the query.' }),
  datasourceId: z
    .string()
    .meta({ description: 'The ID of the datasource the query belongs to.' })
    .exactOptional(),
  parameters: z
    .array(z.string())
    .meta({ description: 'The bindings which are required to perform this query.' })
    .exactOptional(),
  fields: z
    .object({})
    .meta({ description: 'The fields that are used to perform this query, e.g. the sql statement' })
    .exactOptional(),
  queryVerb: z
    .enum(['create', 'read', 'update', 'delete'])
    .meta({ description: 'The verb that describes this query.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the query.' }),
  schema: z
    .object({})
    .meta({ description: 'The schema of the data returned when the query is executed.' }),
  transformer: z
    .string()
    .meta({
      description:
        'The JavaScript transformer function, applied after the query responds with data.',
    })
    .exactOptional(),
  readable: z
    .boolean()
    .meta({ description: 'Whether the query has readable data.' })
    .exactOptional(),
})

export type QuerySchema = z.infer<typeof QuerySchema>

export const QuerySearchSchema = z.object({
  data: z.array(
    z.object({
      _id: z.string().meta({ description: 'The ID of the query.' }),
      datasourceId: z
        .string()
        .meta({ description: 'The ID of the datasource the query belongs to.' })
        .exactOptional(),
      parameters: z
        .array(z.string())
        .meta({ description: 'The bindings which are required to perform this query.' })
        .exactOptional(),
      fields: z
        .object({})
        .meta({
          description: 'The fields that are used to perform this query, e.g. the sql statement',
        })
        .exactOptional(),
      queryVerb: z
        .enum(['create', 'read', 'update', 'delete'])
        .meta({ description: 'The verb that describes this query.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the query.' }),
      schema: z
        .object({})
        .meta({ description: 'The schema of the data returned when the query is executed.' }),
      transformer: z
        .string()
        .meta({
          description:
            'The JavaScript transformer function, applied after the query responds with data.',
        })
        .exactOptional(),
      readable: z
        .boolean()
        .meta({ description: 'Whether the query has readable data.' })
        .exactOptional(),
    }),
  ),
})

export type QuerySearchSchema = z.infer<typeof QuerySearchSchema>

export const UserSchema = z.object({
  email: z.string().meta({ description: 'The email address of the user, this must be unique.' }),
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
    .meta({ description: 'If set to true forces the user to reset their password on first login.' })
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
        .meta({ description: 'If set to true the user will be able to administrate the system.' })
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
})

export type UserSchema = z.infer<typeof UserSchema>

export const UserOutputSchema = z.object({
  data: z.object({
    email: z.string().meta({ description: 'The email address of the user, this must be unique.' }),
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
          .meta({ description: 'If set to true the user will be able to administrate the system.' })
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
      .meta({ description: 'The IDs of the groups the user belongs to.' })
      .exactOptional(),
    _id: z.string().meta({ description: 'The ID of the user.' }),
  }),
})

export type UserOutputSchema = z.infer<typeof UserOutputSchema>

export const UserSearchSchema = z.object({
  data: z.array(
    z.object({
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
        .meta({ description: 'The IDs of the groups the user belongs to.' })
        .exactOptional(),
      _id: z.string().meta({ description: 'The ID of the user.' }),
    }),
  ),
})

export type UserSearchSchema = z.infer<typeof UserSearchSchema>

export const RowSearchSchema = z.object({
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
        description: 'Searches for rows that have a column value that is exactly the value set.',
      })
      .exactOptional(),
    notEqual: z
      .object({})
      .meta({
        description: 'Searches for any row which does not contain the specified column value.',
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
})

export type RowSearchSchema = z.infer<typeof RowSearchSchema>

export const NameSearchSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The name to be used when searching - this will be used in a case insensitive starts with match.',
    }),
})

export type NameSearchSchema = z.infer<typeof NameSearchSchema>

export const RolesAssignSchema = z.object({
  appBuilder: z
    .object({
      appId: z
        .string()
        .meta({
          description: 'The app that the users should have app builder privileges granted for.',
        }),
    })
    .meta({ description: 'Allow setting users to builders per app.' })
    .exactOptional(),
  builder: z
    .boolean()
    .meta({ description: 'Add/remove global builder permissions from the list of users.' })
    .exactOptional(),
  admin: z
    .boolean()
    .meta({ description: 'Add/remove global admin permissions from the list of users.' })
    .exactOptional(),
  role: z
    .object({
      roleId: z
        .string()
        .meta({ description: 'The role ID, such as BASIC, ADMIN or a custom role ID.' }),
      appId: z.string().meta({ description: 'The app that the role relates to.' }),
    })
    .meta({ description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' })
    .exactOptional(),
  userIds: z
    .array(z.string())
    .meta({ description: 'The user IDs to be updated to add/remove the specified roles.' }),
})

export type RolesAssignSchema = z.infer<typeof RolesAssignSchema>

export const RolesUnAssignSchema = z.object({
  appBuilder: z
    .object({
      appId: z
        .string()
        .meta({
          description: 'The app that the users should have app builder privileges granted for.',
        }),
    })
    .meta({ description: 'Allow setting users to builders per app.' })
    .exactOptional(),
  builder: z
    .boolean()
    .meta({ description: 'Add/remove global builder permissions from the list of users.' })
    .exactOptional(),
  admin: z
    .boolean()
    .meta({ description: 'Add/remove global admin permissions from the list of users.' })
    .exactOptional(),
  role: z
    .object({
      roleId: z
        .string()
        .meta({ description: 'The role ID, such as BASIC, ADMIN or a custom role ID.' }),
      appId: z.string().meta({ description: 'The app that the role relates to.' }),
    })
    .meta({ description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' })
    .exactOptional(),
  userIds: z
    .array(z.string())
    .meta({ description: 'The user IDs to be updated to add/remove the specified roles.' }),
})

export type RolesUnAssignSchema = z.infer<typeof RolesUnAssignSchema>

export const RolesOutputSchema = z.object({
  data: z.object({ userIds: z.array(z.string()).meta({ description: "The updated users' IDs" }) }),
})

export type RolesOutputSchema = z.infer<typeof RolesOutputSchema>

export const ViewSchema = z
  .object({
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
                      .xor([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())])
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
                              description: 'The type of search operation which is being performed.',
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
            .meta({ description: 'The type of sort to perform (by number, or by alphabetically).' })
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
  })
  .meta({ description: 'The view to be created/updated.' })

export type ViewSchema = z.infer<typeof ViewSchema>

export const ViewOutputSchema = z.object({
  data: z
    .object({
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
                        .xor([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())])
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
      id: z.string().meta({ description: 'The ID of the view.' }),
    })
    .meta({ description: 'The view to be created/updated.' }),
})

export type ViewOutputSchema = z.infer<typeof ViewOutputSchema>

export const ViewSearchSchema = z.object({
  data: z.array(
    z
      .object({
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
        id: z.string().meta({ description: 'The ID of the view.' }),
      })
      .meta({ description: 'The view to be created/updated.' }),
  ),
})

export type ViewSearchSchema = z.infer<typeof ViewSearchSchema>

export const UserGroupListSchema = z.object({
  data: z.array(
    z.object({
      _id: z.string().meta({ description: "The group ID to use in a user's userGroups array." }),
      name: z.string().meta({ description: "The group's name." }),
      isDefault: z
        .boolean()
        .meta({ description: 'Whether new users are automatically assigned to this group.' }),
      managedByScim: z
        .boolean()
        .meta({
          description:
            'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
        }),
    }),
  ),
})

export type UserGroupListSchema = z.infer<typeof UserGroupListSchema>
