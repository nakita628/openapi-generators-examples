import * as z from 'zod'

export const WorkbookCursorSchema = z.int()

export type WorkbookCursorSchema = z.infer<typeof WorkbookCursorSchema>

export const RowIdSchema = z
  .string()
  .regex(
    /row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
  )
  .length(77)

export type RowIdSchema = z.infer<typeof RowIdSchema>

export const CreatedRowsMapSchema = z.record(z.string(), RowIdSchema)

export type CreatedRowsMapSchema = z.infer<typeof CreatedRowsMapSchema>

export const BatchItemIdSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(64)

export type BatchItemIdSchema = z.infer<typeof BatchItemIdSchema>

export const BatchErrorMessageSchema = z.string().regex(/^(?!\s*$).+/)

export type BatchErrorMessageSchema = z.infer<typeof BatchErrorMessageSchema>

export const FailedBatchItemSchema = z
  .object({
    id: z.intersection(
      BatchItemIdSchema,
      z
        .any()
        .meta({
          description:
            ' The id of the batch item that failed. This is the batch item id for the BatchCreateTableRows and BatchUpsertTableRows operations and the row id for the BatchUpdateTableRows and BatchDeleteTableRows operations. ',
        }),
    ),
    errorMessage: z.intersection(
      BatchErrorMessageSchema,
      z
        .any()
        .meta({ description: ' The error message that indicates why the batch item failed. ' }),
    ),
  })
  .meta({
    description:
      ' A single item in a batch that failed to perform the intended action because of an error preventing it from succeeding. ',
  })

export type FailedBatchItemSchema = z.infer<typeof FailedBatchItemSchema>

export const FailedBatchItemsSchema = z.array(FailedBatchItemSchema).min(0).max(100)

export type FailedBatchItemsSchema = z.infer<typeof FailedBatchItemsSchema>

export const BatchCreateTableRowsResultSchema = z.object({
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({
        description:
          'The updated workbook cursor after adding the new rows at the end of the table.',
      }),
  ),
  createdRows: z.intersection(
    CreatedRowsMapSchema,
    z
      .any()
      .meta({
        description: 'The map of batch item id to the row id that was created for that item.',
      }),
  ),
  failedBatchItems: z
    .intersection(
      FailedBatchItemsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of batch items in the request that could not be added to the table. Each element in this list contains one item from the request that could not be added to the table along with the reason why that item could not be added. ',
        }),
    )
    .exactOptional(),
})

export type BatchCreateTableRowsResultSchema = z.infer<typeof BatchCreateTableRowsResultSchema>

export const FactSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(8192)

export type FactSchema = z.infer<typeof FactSchema>

export const FactListSchema = z.array(FactSchema).min(0).max(220)

export type FactListSchema = z.infer<typeof FactListSchema>

export const CellInputSchema = z
  .object({
    fact: z
      .intersection(
        FactSchema,
        z
          .any()
          .meta({
            description:
              ' Fact represents the data that is entered into a cell. This data can be free text or a formula. Formulas need to start with the equals (=) sign. ',
          }),
      )
      .exactOptional(),
    facts: z
      .intersection(
        FactListSchema,
        z
          .any()
          .meta({
            description:
              ' A list representing the values that are entered into a ROWSET cell. Facts list can have either only values or rowIDs, and rowIDs should from the same table. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> CellInput object contains the data needed to create or update cells in a table. </p> <note> <p> CellInput object has only a facts field or a fact field, but not both. A 400 bad request will be thrown if both fact and facts field are present. </p> </note>',
  })

export type CellInputSchema = z.infer<typeof CellInputSchema>

export const RowDataInputSchema = z.record(z.string(), CellInputSchema)

export type RowDataInputSchema = z.infer<typeof RowDataInputSchema>

export const CreateRowDataSchema = z
  .object({
    batchItemId: z.intersection(
      BatchItemIdSchema,
      z
        .any()
        .meta({
          description:
            ' An external identifier that represents the single row that is being created as part of the BatchCreateTableRows request. This can be any string that you can use to identify the row in the request. The BatchCreateTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
        }),
    ),
    cellsToCreate: z.intersection(
      RowDataInputSchema,
      z
        .any()
        .meta({
          description:
            ' A map representing the cells to create in the new row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
        }),
    ),
  })
  .meta({
    description:
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
  })

export type CreateRowDataSchema = z.infer<typeof CreateRowDataSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const RequestTimeoutExceptionSchema = z.any()

export type RequestTimeoutExceptionSchema = z.infer<typeof RequestTimeoutExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const BatchDeleteTableRowsResultSchema = z.object({
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({ description: 'The updated workbook cursor after deleting the rows from the table.' }),
  ),
  failedBatchItems: z
    .intersection(
      FailedBatchItemsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of row ids in the request that could not be deleted from the table. Each element in this list contains one row id from the request that could not be deleted along with the reason why that item could not be deleted. ',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteTableRowsResultSchema = z.infer<typeof BatchDeleteTableRowsResultSchema>

export const BatchUpdateTableRowsResultSchema = z.object({
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({
        description:
          'The updated workbook cursor after adding the new rows at the end of the table.',
      }),
  ),
  failedBatchItems: z
    .intersection(
      FailedBatchItemsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of batch items in the request that could not be updated in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated. ',
        }),
    )
    .exactOptional(),
})

export type BatchUpdateTableRowsResultSchema = z.infer<typeof BatchUpdateTableRowsResultSchema>

export const UpdateRowDataSchema = z
  .object({
    rowId: z.intersection(
      RowIdSchema,
      z.any().meta({ description: ' The id of the row that needs to be updated. ' }),
    ),
    cellsToUpdate: z.intersection(
      RowDataInputSchema,
      z
        .any()
        .meta({
          description:
            ' A map representing the cells to update in the given row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
        }),
    ),
  })
  .meta({
    description:
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
  })

export type UpdateRowDataSchema = z.infer<typeof UpdateRowDataSchema>

export const RowIdListSchema = z.array(RowIdSchema).min(1).max(100)

export type RowIdListSchema = z.infer<typeof RowIdListSchema>

export const UpsertActionSchema = z.enum(['UPDATED', 'APPENDED'])

export type UpsertActionSchema = z.infer<typeof UpsertActionSchema>

export const UpsertRowsResultSchema = z
  .object({
    rowIds: z.intersection(
      RowIdListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of row ids that were changed as part of an upsert row operation. If the upsert resulted in an update, this list could potentially contain multiple rows that matched the filter and hence got updated. If the upsert resulted in an append, this list would only have the single row that was appended. ',
        }),
    ),
    upsertAction: z.intersection(
      UpsertActionSchema,
      z.any().meta({ description: ' The result of the upsert action. ' }),
    ),
  })
  .meta({ description: ' An object that represents the result of a single upsert row request. ' })

export type UpsertRowsResultSchema = z.infer<typeof UpsertRowsResultSchema>

export const UpsertRowsResultMapSchema = z.record(z.string(), UpsertRowsResultSchema)

export type UpsertRowsResultMapSchema = z.infer<typeof UpsertRowsResultMapSchema>

export const BatchUpsertTableRowsResultSchema = z.object({
  rows: z.intersection(
    UpsertRowsResultMapSchema,
    z
      .any()
      .meta({
        description:
          ' A map with the batch item id as the key and the result of the upsert operation as the value. The result of the upsert operation specifies whether existing rows were updated or a new row was appended, along with the list of row ids that were affected. ',
      }),
  ),
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({
        description: 'The updated workbook cursor after updating or appending rows in the table.',
      }),
  ),
  failedBatchItems: z
    .intersection(
      FailedBatchItemsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of batch items in the request that could not be updated or appended in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated or appended. ',
        }),
    )
    .exactOptional(),
})

export type BatchUpsertTableRowsResultSchema = z.infer<typeof BatchUpsertTableRowsResultSchema>

export const FormulaSchema = z.string().regex(/^=.*/).min(0).max(8192)

export type FormulaSchema = z.infer<typeof FormulaSchema>

export const FilterSchema = z
  .object({
    formula: z.intersection(
      FormulaSchema,
      z
        .any()
        .meta({
          description:
            ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
        }),
    ),
    contextRowId: z
      .intersection(
        RowIdSchema,
        z
          .any()
          .meta({
            description:
              ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
  })

export type FilterSchema = z.infer<typeof FilterSchema>

export const UpsertRowDataSchema = z
  .object({
    batchItemId: z.intersection(
      BatchItemIdSchema,
      z
        .any()
        .meta({
          description:
            ' An external identifier that represents a single item in the request that is being upserted as part of the BatchUpsertTableRows request. This can be any string that you can use to identify the item in the request. The BatchUpsertTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
        }),
    ),
    filter: z.intersection(
      FilterSchema,
      z
        .any()
        .meta({
          description:
            "<p> The filter formula to use to find existing matching rows to update. The formula needs to return zero or more rows. If the formula returns 0 rows, then a new row will be appended in the target table. If the formula returns one or more rows, then the returned rows will be updated. </p> <p> Note that the filter formula needs to return rows from the target table for the upsert operation to succeed. If the filter formula has a syntax error or it doesn't evaluate to zero or more rows in the target table for any one item in the input list, then the entire BatchUpsertTableRows request fails and no updates are made to the table. </p>",
        }),
    ),
    cellsToUpdate: z.intersection(
      RowDataInputSchema,
      z
        .any()
        .meta({
          description:
            ' A map representing the cells to update for the matching rows or an appended row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
        }),
    ),
  })
  .meta({
    description:
      ' Data needed to upsert rows in a table as part of a single item in the BatchUpsertTableRows request. ',
  })

export type UpsertRowDataSchema = z.infer<typeof UpsertRowDataSchema>

export const TableDataImportJobStatusSchema = z.enum([
  'SUBMITTED',
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
])

export type TableDataImportJobStatusSchema = z.infer<typeof TableDataImportJobStatusSchema>

export const TableDataImportJobMessageSchema = z.string()

export type TableDataImportJobMessageSchema = z.infer<typeof TableDataImportJobMessageSchema>

export const EmailSchema = z
  .string()
  .regex(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .min(3)
  .max(254)

export type EmailSchema = z.infer<typeof EmailSchema>

export const AwsUserArnSchema = z.string().min(20).max(2048)

export type AwsUserArnSchema = z.infer<typeof AwsUserArnSchema>

export const ImportJobSubmitterSchema = z
  .object({
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({ description: 'The email id of the submitter of the import job, if available.' }),
      )
      .exactOptional(),
    userArn: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description: 'The AWS user ARN of the submitter of the import job, if available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains the attributes of the submitter of the import job.',
  })

export type ImportJobSubmitterSchema = z.infer<typeof ImportJobSubmitterSchema>

export const TimestampInMillisSchema = z.iso.datetime({ offset: true })

export type TimestampInMillisSchema = z.infer<typeof TimestampInMillisSchema>

export const SourceDataColumnIndexSchema = z.int().min(1)

export type SourceDataColumnIndexSchema = z.infer<typeof SourceDataColumnIndexSchema>

export const SourceDataColumnPropertiesSchema = z
  .object({
    columnIndex: z
      .intersection(
        SourceDataColumnIndexSchema,
        z.any().meta({ description: 'The index of the column in the input file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the properties for importing data to a specific column in a table.',
  })

export type SourceDataColumnPropertiesSchema = z.infer<typeof SourceDataColumnPropertiesSchema>

export const ImportColumnMapSchema = z.record(z.string(), SourceDataColumnPropertiesSchema)

export type ImportColumnMapSchema = z.infer<typeof ImportColumnMapSchema>

export const DestinationOptionsSchema = z
  .object({
    columnMap: z
      .intersection(
        ImportColumnMapSchema,
        z
          .any()
          .meta({
            description: 'A map of the column id to the import properties for each column.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the options relating to the destination of the import request.',
  })

export type DestinationOptionsSchema = z.infer<typeof DestinationOptionsSchema>

export const DelimitedTextDelimiterSchema = z
  .string()
  .regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]?$/)
  .length(1)

export type DelimitedTextDelimiterSchema = z.infer<typeof DelimitedTextDelimiterSchema>

export const HasHeaderRowSchema = z.boolean()

export type HasHeaderRowSchema = z.infer<typeof HasHeaderRowSchema>

export const IgnoreEmptyRowsSchema = z.boolean()

export type IgnoreEmptyRowsSchema = z.infer<typeof IgnoreEmptyRowsSchema>

export const ImportDataCharacterEncodingSchema = z.enum([
  'UTF-8',
  'US-ASCII',
  'ISO-8859-1',
  'UTF-16BE',
  'UTF-16LE',
  'UTF-16',
])

export type ImportDataCharacterEncodingSchema = z.infer<typeof ImportDataCharacterEncodingSchema>

export const DelimitedTextImportOptionsSchema = z
  .object({
    delimiter: z.intersection(
      DelimitedTextDelimiterSchema,
      z
        .any()
        .meta({
          description: 'The delimiter to use for separating columns in a single row of the input.',
        }),
    ),
    hasHeaderRow: z
      .intersection(
        HasHeaderRowSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the input file has a header row at the top containing the column names.',
          }),
      )
      .exactOptional(),
    ignoreEmptyRows: z
      .intersection(
        IgnoreEmptyRowsSchema,
        z
          .any()
          .meta({
            description:
              'A parameter to indicate whether empty rows should be ignored or be included in the import.',
          }),
      )
      .exactOptional(),
    dataCharacterEncoding: z
      .intersection(
        ImportDataCharacterEncodingSchema,
        z.any().meta({ description: 'The encoding of the data in the input file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An object that contains the options relating to parsing delimited text as part of an import request. ',
  })

export type DelimitedTextImportOptionsSchema = z.infer<typeof DelimitedTextImportOptionsSchema>

export const ImportOptionsSchema = z
  .object({
    destinationOptions: z
      .intersection(
        DestinationOptionsSchema,
        z.any().meta({ description: 'Options relating to the destination of the import request.' }),
      )
      .exactOptional(),
    delimitedTextOptions: z
      .intersection(
        DelimitedTextImportOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the options specified by the sumitter of the import request.',
  })

export type ImportOptionsSchema = z.infer<typeof ImportOptionsSchema>

export const SecureURLSchema = z
  .string()
  .regex(/^https:\/\/[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .min(1)
  .max(8000)

export type SecureURLSchema = z.infer<typeof SecureURLSchema>

export const ImportDataSourceConfigSchema = z
  .object({
    dataSourceUrl: z
      .intersection(
        SecureURLSchema,
        z
          .any()
          .meta({
            description:
              ' The URL from which source data will be downloaded for the import request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An object that contains the configuration parameters for the data source of an import request. ',
  })

export type ImportDataSourceConfigSchema = z.infer<typeof ImportDataSourceConfigSchema>

export const ImportDataSourceSchema = z
  .object({
    dataSourceConfig: z.intersection(
      ImportDataSourceConfigSchema,
      z
        .any()
        .meta({ description: 'The configuration parameters for the data source of the import' }),
    ),
  })
  .meta({
    description:
      'An object that has details about the source of the data that was submitted for import.',
  })

export type ImportDataSourceSchema = z.infer<typeof ImportDataSourceSchema>

export const TableDataImportJobMetadataSchema = z
  .object({
    submitter: z.intersection(
      ImportJobSubmitterSchema,
      z.any().meta({ description: 'Details about the submitter of the import request.' }),
    ),
    submitTime: z.intersection(
      TimestampInMillisSchema,
      z.any().meta({ description: 'The timestamp when the job was submitted for import.' }),
    ),
    importOptions: z.intersection(
      ImportOptionsSchema,
      z
        .any()
        .meta({
          description:
            'The options that was specified at the time of submitting the import request.',
        }),
    ),
    dataSource: z.intersection(
      ImportDataSourceSchema,
      z.any().meta({ description: 'The source of the data that was submitted for import.' }),
    ),
  })
  .meta({
    description: 'The metadata associated with the table data import job that was submitted.',
  })

export type TableDataImportJobMetadataSchema = z.infer<typeof TableDataImportJobMetadataSchema>

export const ErrorCodeSchema = z.enum([
  'ACCESS_DENIED',
  'INVALID_URL_ERROR',
  'INVALID_IMPORT_OPTIONS_ERROR',
  'INVALID_TABLE_ID_ERROR',
  'INVALID_TABLE_COLUMN_ID_ERROR',
  'TABLE_NOT_FOUND_ERROR',
  'FILE_EMPTY_ERROR',
  'INVALID_FILE_TYPE_ERROR',
  'FILE_PARSING_ERROR',
  'FILE_SIZE_LIMIT_ERROR',
  'FILE_NOT_FOUND_ERROR',
  'UNKNOWN_ERROR',
  'RESOURCE_NOT_FOUND_ERROR',
  'SYSTEM_LIMIT_ERROR',
])

export type ErrorCodeSchema = z.infer<typeof ErrorCodeSchema>

export const DescribeTableDataImportJobResultSchema = z.object({
  jobStatus: z.intersection(
    TableDataImportJobStatusSchema,
    z.any().meta({ description: ' The current status of the import job. ' }),
  ),
  message: z.intersection(
    TableDataImportJobMessageSchema,
    z
      .any()
      .meta({
        description:
          ' A message providing more details about the current status of the import job. ',
      }),
  ),
  jobMetadata: z.intersection(
    TableDataImportJobMetadataSchema,
    z.any().meta({ description: ' The metadata about the job that was submitted for import. ' }),
  ),
  errorCode: z
    .intersection(
      ErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            ' If job status is failed, error code to understand reason for the failure. ',
        }),
    )
    .exactOptional(),
})

export type DescribeTableDataImportJobResultSchema = z.infer<
  typeof DescribeTableDataImportJobResultSchema
>

export const NameSchema = z.string()

export type NameSchema = z.infer<typeof NameSchema>

export const FormatSchema = z.enum([
  'AUTO',
  'NUMBER',
  'CURRENCY',
  'DATE',
  'TIME',
  'DATE_TIME',
  'PERCENTAGE',
  'TEXT',
  'ACCOUNTING',
  'CONTACT',
  'ROWLINK',
  'ROWSET',
])

export type FormatSchema = z.infer<typeof FormatSchema>

export const ColumnMetadataSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the column.' })),
    format: z.intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the column.' }),
    ),
  })
  .meta({ description: 'Metadata for column in the table.' })

export type ColumnMetadataSchema = z.infer<typeof ColumnMetadataSchema>

export const ResultHeaderSchema = z.array(ColumnMetadataSchema)

export type ResultHeaderSchema = z.infer<typeof ResultHeaderSchema>

export const RawValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(32767)

export type RawValueSchema = z.infer<typeof RawValueSchema>

export const FormattedValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(8192)

export type FormattedValueSchema = z.infer<typeof FormattedValueSchema>

export const DataItemSchema = z
  .object({
    overrideFormat: z
      .intersection(
        FormatSchema,
        z
          .any()
          .meta({
            description:
              ' The overrideFormat is optional and is specified only if a particular row of data has a different format for the data than the default format defined on the screen or the table. ',
          }),
      )
      .exactOptional(),
    rawValue: z
      .intersection(
        RawValueSchema,
        z.any().meta({ description: 'The raw value of the data. e.g. jsmith@example.com' }),
      )
      .exactOptional(),
    formattedValue: z
      .intersection(
        FormattedValueSchema,
        z.any().meta({ description: 'The formatted value of the data. e.g. John Smith.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data in a particular data cell defined on the screen.' })

export type DataItemSchema = z.infer<typeof DataItemSchema>

export const DataItemsSchema = z.array(DataItemSchema)

export type DataItemsSchema = z.infer<typeof DataItemsSchema>

export const ResultRowSchema = z
  .object({
    rowId: z
      .intersection(RowIdSchema, z.any().meta({ description: 'The ID for a particular row.' }))
      .exactOptional(),
    dataItems: z.intersection(
      DataItemsSchema,
      z.any().meta({ description: 'List of all the data cells in a row.' }),
    ),
  })
  .meta({ description: 'A single row in the ResultSet.' })

export type ResultRowSchema = z.infer<typeof ResultRowSchema>

export const ResultRowsSchema = z.array(ResultRowSchema)

export type ResultRowsSchema = z.infer<typeof ResultRowsSchema>

export const ResultSetSchema = z
  .object({
    headers: z.intersection(
      ResultHeaderSchema,
      z
        .any()
        .meta({
          description:
            '<p> List of headers for all the data cells in the block. The header identifies the name and default format of the data cell. Data cells appear in the same order in all rows as defined in the header. The names and formats are not repeated in the rows. If a particular row does not have a value for a data cell, a blank value is used. </p> <p> For example, a task list that displays the task name, due date and assigned person might have headers [ { "name": "Task Name"}, {"name": "Due Date", "format": "DATE"}, {"name": "Assigned", "format": "CONTACT"} ]. Every row in the result will have the task name as the first item, due date as the second item and assigned person as the third item. If a particular task does not have a due date, that row will still have a blank value in the second element and the assigned person will still be in the third element. </p>',
        }),
    ),
    rows: z.intersection(
      ResultRowsSchema,
      z
        .any()
        .meta({
          description:
            ' List of rows returned by the request. Each row has a row Id and a list of data cells in that row. The data cells will be present in the same order as they are defined in the header. ',
        }),
    ),
  })
  .meta({
    description:
      ' ResultSet contains the results of the request for a single block or list defined on the screen. ',
  })

export type ResultSetSchema = z.infer<typeof ResultSetSchema>

export const ResultSetMapSchema = z.record(z.string(), ResultSetSchema)

export type ResultSetMapSchema = z.infer<typeof ResultSetMapSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(1024)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const GetScreenDataResultSchema = z.object({
  results: z.intersection(
    ResultSetMapSchema,
    z.any().meta({ description: 'A map of all the rows on the screen keyed by block name.' }),
  ),
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({
        description:
          ' Indicates the cursor of the workbook at which the data returned by this workbook is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
      }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the query has been loaded. ',
        }),
    )
    .exactOptional(),
})

export type GetScreenDataResultSchema = z.infer<typeof GetScreenDataResultSchema>

export const VariableValueSchema = z
  .object({
    rawValue: z.intersection(
      RawValueSchema,
      z.any().meta({ description: 'Raw value of the variable.' }),
    ),
  })
  .meta({
    description:
      'The input variables to the app to be used by the InvokeScreenAutomation action request.',
  })

export type VariableValueSchema = z.infer<typeof VariableValueSchema>

export const InvokeScreenAutomationResultSchema = z.object({
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({ description: 'The updated workbook cursor after performing the automation action.' }),
  ),
})

export type InvokeScreenAutomationResultSchema = z.infer<typeof InvokeScreenAutomationResultSchema>

export const AutomationExecutionExceptionSchema = z.any()

export type AutomationExecutionExceptionSchema = z.infer<typeof AutomationExecutionExceptionSchema>

export const AutomationExecutionTimeoutExceptionSchema = z.any()

export type AutomationExecutionTimeoutExceptionSchema = z.infer<
  typeof AutomationExecutionTimeoutExceptionSchema
>

export const ResourceIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
  .length(36)

export type ResourceIdSchema = z.infer<typeof ResourceIdSchema>

export const TableColumnNameSchema = z.string()

export type TableColumnNameSchema = z.infer<typeof TableColumnNameSchema>

export const TableColumnSchema = z
  .object({
    tableColumnId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The id of the column in the table.' }),
      )
      .exactOptional(),
    tableColumnName: z
      .intersection(
        TableColumnNameSchema,
        z.any().meta({ description: 'The name of the column in the table.' }),
      )
      .exactOptional(),
    format: z
      .intersection(
        FormatSchema,
        z
          .any()
          .meta({
            description:
              " The column level format that is applied in the table. An empty value in this field means that the column format is the default value 'AUTO'. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains attributes about a single column in a table' })

export type TableColumnSchema = z.infer<typeof TableColumnSchema>

export const TableColumnsSchema = z.array(TableColumnSchema)

export type TableColumnsSchema = z.infer<typeof TableColumnsSchema>

export const ListTableColumnsResultSchema = z.object({
  tableColumns: z.intersection(
    TableColumnsSchema,
    z.any().meta({ description: ' The list of columns in the table. ' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
    )
    .exactOptional(),
  workbookCursor: z
    .intersection(
      WorkbookCursorSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        }),
    )
    .exactOptional(),
})

export type ListTableColumnsResultSchema = z.infer<typeof ListTableColumnsResultSchema>

export const ResourceIdsSchema = z.array(ResourceIdSchema).min(1).max(100)

export type ResourceIdsSchema = z.infer<typeof ResourceIdsSchema>

export const FormattedValuesListSchema = z.array(FormattedValueSchema).min(0).max(220)

export type FormattedValuesListSchema = z.infer<typeof FormattedValuesListSchema>

export const CellSchema = z
  .object({
    formula: z
      .intersection(
        FormulaSchema,
        z
          .any()
          .meta({
            description:
              ' The formula contained in the cell. This field is empty if a cell does not have a formula. ',
          }),
      )
      .exactOptional(),
    format: z
      .intersection(
        FormatSchema,
        z
          .any()
          .meta({
            description:
              'The format of the cell. If this field is empty, then the format is either not specified in the workbook or the format is set to AUTO.',
          }),
      )
      .exactOptional(),
    rawValue: z
      .intersection(
        RawValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> The raw value of the data contained in the cell. The raw value depends on the format of the data in the cell. However the attribute in the API return value is always a string containing the raw value. </p> <p> Cells with format DATE, DATE_TIME or TIME have the raw value as a floating point number where the whole number represents the number of days since 1/1/1900 and the fractional part represents the fraction of the day since midnight. For example, a cell with date 11/3/2020 has the raw value "44138". A cell with the time 9:00 AM has the raw value "0.375" and a cell with date/time value of 11/3/2020 9:00 AM has the raw value "44138.375". Notice that even though the raw value is a number in all three cases, it is still represented as a string. </p> <p> Cells with format NUMBER, CURRENCY, PERCENTAGE and ACCOUNTING have the raw value of the data as the number representing the data being displayed. For example, the number 1.325 with two decimal places in the format will have it\'s raw value as "1.325" and formatted value as "1.33". A currency value for $10 will have the raw value as "10" and formatted value as "$10.00". A value representing 20% with two decimal places in the format will have its raw value as "0.2" and the formatted value as "20.00%". An accounting value of -$25 will have "-25" as the raw value and "$ (25.00)" as the formatted value. </p> <p> Cells with format TEXT will have the raw text as the raw value. For example, a cell with text "John Smith" will have "John Smith" as both the raw value and the formatted value. </p> <p> Cells with format CONTACT will have the name of the contact as a formatted value and the email address of the contact as the raw value. For example, a contact for John Smith will have "John Smith" as the formatted value and "john.smith@example.com" as the raw value. </p> <p> Cells with format ROWLINK (aka picklist) will have the first column of the linked row as the formatted value and the row id of the linked row as the raw value. For example, a cell containing a picklist to a table that displays task status might have "Completed" as the formatted value and "row:dfcefaee-5b37-4355-8f28-40c3e4ff5dd4/ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format ROWSET (aka multi-select or multi-record picklist) will by default have the first column of each of the linked rows as the formatted value in the list, and the rowset id of the linked rows as the raw value. For example, a cell containing a multi-select picklist to a table that contains items might have "Item A", "Item B" in the formatted value list and "rows:b742c1f4-6cb0-4650-a845-35eb86fcc2bb/ [fdea123b-8f68-474a-aa8a-5ff87aa333af,6daf41f0-a138-4eee-89da-123086d36ecf]" as the raw value. </p> <p> Cells with format ATTACHMENT will have the name of the attachment as the formatted value and the attachment id as the raw value. For example, a cell containing an attachment named "image.jpeg" will have "image.jpeg" as the formatted value and "attachment:ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format AUTO or cells without any format that are auto-detected as one of the formats above will contain the raw and formatted values as mentioned above, based on the auto-detected formats. If there is no auto-detected format, the raw and formatted values will be the same as the data in the cell. </p>',
          }),
      )
      .exactOptional(),
    formattedValue: z
      .intersection(
        FormattedValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> The formatted value of the cell. This is the value that you see displayed in the cell in the UI. </p> <p> Note that the formatted value of a cell is always represented as a string irrespective of the data that is stored in the cell. For example, if a cell contains a date, the formatted value of the cell is the string representation of the formatted date being shown in the cell in the UI. See details in the rawValue field below for how cells of different formats will have different raw and formatted values. </p>',
          }),
      )
      .exactOptional(),
    formattedValues: z
      .intersection(
        FormattedValuesListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of formatted values of the cell. This field is only returned when the cell is ROWSET format (aka multi-select or multi-record picklist). Values in the list are always represented as strings. The formattedValue field will be empty if this field is returned. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents a single cell in a table.' })

export type CellSchema = z.infer<typeof CellSchema>

export const CellsSchema = z.array(CellSchema)

export type CellsSchema = z.infer<typeof CellsSchema>

export const TableRowSchema = z
  .object({
    rowId: z.intersection(
      RowIdSchema,
      z.any().meta({ description: 'The id of the row in the table.' }),
    ),
    cells: z.intersection(
      CellsSchema,
      z
        .any()
        .meta({
          description:
            'A list of cells in the table row. The cells appear in the same order as the columns of the table. ',
        }),
    ),
  })
  .meta({ description: 'An object that contains attributes about a single row in a table' })

export type TableRowSchema = z.infer<typeof TableRowSchema>

export const TableRowsSchema = z.array(TableRowSchema)

export type TableRowsSchema = z.infer<typeof TableRowsSchema>

export const ListTableRowsResultSchema = z.object({
  columnIds: z.intersection(
    ResourceIdsSchema,
    z
      .any()
      .meta({
        description: ' The list of columns in the table whose row data is returned in the result. ',
      }),
  ),
  rows: z.intersection(
    TableRowsSchema,
    z
      .any()
      .meta({
        description:
          ' The list of rows in the table. Note that this result is paginated, so this list contains a maximum of 100 rows. ',
      }),
  ),
  rowIdsNotFound: z
    .intersection(
      RowIdListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of row ids included in the request that were not found in the table. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
    )
    .exactOptional(),
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({
        description:
          ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
      }),
  ),
})

export type ListTableRowsResultSchema = z.infer<typeof ListTableRowsResultSchema>

export const TableNameSchema = z.string()

export type TableNameSchema = z.infer<typeof TableNameSchema>

export const TableSchema = z
  .object({
    tableId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The id of the table.' }))
      .exactOptional(),
    tableName: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
  })
  .meta({ description: 'An object representing the properties of a table in a workbook.' })

export type TableSchema = z.infer<typeof TableSchema>

export const TablesSchema = z.array(TableSchema)

export type TablesSchema = z.infer<typeof TablesSchema>

export const ListTablesResultSchema = z.object({
  tables: z.intersection(
    TablesSchema,
    z.any().meta({ description: ' The list of tables in the workbook. ' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
    )
    .exactOptional(),
  workbookCursor: z
    .intersection(
      WorkbookCursorSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        }),
    )
    .exactOptional(),
})

export type ListTablesResultSchema = z.infer<typeof ListTablesResultSchema>

export const TagValueSchema = z
  .string()
  .regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .min(1)
  .max(100)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagsMapSchema = z
  .record(z.string(), TagValueSchema)
  .meta({ description: 'A string to string map representing tags' })

export type TagsMapSchema = z.infer<typeof TagsMapSchema>

export const ListTagsForResourceResultSchema = z.object({
  tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: "The resource's tags." }))
    .exactOptional(),
})

export type ListTagsForResourceResultSchema = z.infer<typeof ListTagsForResourceResultSchema>

export const QueryTableRowsResultSchema = z.object({
  columnIds: z.intersection(
    ResourceIdsSchema,
    z
      .any()
      .meta({
        description: ' The list of columns in the table whose row data is returned in the result. ',
      }),
  ),
  rows: z.intersection(
    TableRowsSchema,
    z.any().meta({ description: ' The list of rows in the table that match the query filter. ' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
    )
    .exactOptional(),
  workbookCursor: z.intersection(
    WorkbookCursorSchema,
    z
      .any()
      .meta({
        description:
          ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
      }),
  ),
})

export type QueryTableRowsResultSchema = z.infer<typeof QueryTableRowsResultSchema>

export const JobIdSchema = z
  .string()
  .regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .min(1)
  .max(100)

export type JobIdSchema = z.infer<typeof JobIdSchema>

export const StartTableDataImportJobResultSchema = z.object({
  jobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          ' The id that is assigned to this import job. Future requests to find out the status of this import job need to send this id in the appropriate parameter in the request. ',
      }),
  ),
  jobStatus: z.intersection(
    TableDataImportJobStatusSchema,
    z
      .any()
      .meta({
        description: ' The status of the import job immediately after submitting the request. ',
      }),
  ),
})

export type StartTableDataImportJobResultSchema = z.infer<
  typeof StartTableDataImportJobResultSchema
>

export const TagResourceResultSchema = z.object({})

export type TagResourceResultSchema = z.infer<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = z.object({})

export type UntagResourceResultSchema = z.infer<typeof UntagResourceResultSchema>

export const TagKeySchema = z
  .string()
  .regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .min(1)
  .max(100)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const CreateRowDataListSchema = z.array(CreateRowDataSchema).min(1).max(100)

export type CreateRowDataListSchema = z.infer<typeof CreateRowDataListSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(32)
  .max(64)

export type ClientRequestTokenSchema = z.infer<typeof ClientRequestTokenSchema>

export const BatchCreateTableRowsRequestSchema = z.object({
  rowsToCreate: z.intersection(
    CreateRowDataListSchema,
    z
      .any()
      .meta({
        description:
          '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
      }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
    )
    .exactOptional(),
})

export type BatchCreateTableRowsRequestSchema = z.infer<typeof BatchCreateTableRowsRequestSchema>

export const BatchDeleteTableRowsRequestSchema = z.object({
  rowIds: z.intersection(
    RowIdListSchema,
    z
      .any()
      .meta({
        description:
          '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
      }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteTableRowsRequestSchema = z.infer<typeof BatchDeleteTableRowsRequestSchema>

export const UpdateRowDataListSchema = z.array(UpdateRowDataSchema).min(1).max(100)

export type UpdateRowDataListSchema = z.infer<typeof UpdateRowDataListSchema>

export const BatchUpdateTableRowsRequestSchema = z.object({
  rowsToUpdate: z.intersection(
    UpdateRowDataListSchema,
    z
      .any()
      .meta({
        description:
          '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
      }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
    )
    .exactOptional(),
})

export type BatchUpdateTableRowsRequestSchema = z.infer<typeof BatchUpdateTableRowsRequestSchema>

export const UpsertRowDataListSchema = z.array(UpsertRowDataSchema)

export type UpsertRowDataListSchema = z.infer<typeof UpsertRowDataListSchema>

export const BatchUpsertTableRowsRequestSchema = z.object({
  rowsToUpsert: z.intersection(
    UpsertRowDataListSchema,
    z
      .any()
      .meta({
        description:
          '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
      }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
    )
    .exactOptional(),
})

export type BatchUpsertTableRowsRequestSchema = z.infer<typeof BatchUpsertTableRowsRequestSchema>

export const DescribeTableDataImportJobRequestSchema = z.object({})

export type DescribeTableDataImportJobRequestSchema = z.infer<
  typeof DescribeTableDataImportJobRequestSchema
>

export const VariableValueMapSchema = z.record(z.string(), VariableValueSchema)

export type VariableValueMapSchema = z.infer<typeof VariableValueMapSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const GetScreenDataRequestSchema = z.object({
  workbookId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the workbook that contains the screen.' }),
  ),
  appId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the app that contains the screen.' }),
  ),
  screenId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the screen.' }),
  ),
  variables: z
    .intersection(
      VariableValueMapSchema,
      z
        .any()
        .meta({
          description:
            ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        }),
    )
    .exactOptional(),
})

export type GetScreenDataRequestSchema = z.infer<typeof GetScreenDataRequestSchema>

export const ImportSourceDataFormatSchema = z.literal('DELIMITED_TEXT')

export type ImportSourceDataFormatSchema = z.infer<typeof ImportSourceDataFormatSchema>

export const InvokeScreenAutomationRequestSchema = z.object({
  variables: z
    .intersection(
      VariableValueMapSchema,
      z
        .any()
        .meta({
          description:
            ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
        }),
    )
    .exactOptional(),
  rowId: z
    .intersection(
      RowIdSchema,
      z
        .any()
        .meta({
          description:
            ' The row ID for the automation if the automation is defined inside a block with source or list. ',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
    )
    .exactOptional(),
})

export type InvokeScreenAutomationRequestSchema = z.infer<
  typeof InvokeScreenAutomationRequestSchema
>

export const ListTableColumnsRequestSchema = z.object({})

export type ListTableColumnsRequestSchema = z.infer<typeof ListTableColumnsRequestSchema>

export const ListTableRowsRequestSchema = z.object({
  rowIds: z
    .intersection(
      RowIdListSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of rows to return in each page of the results.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        }),
    )
    .exactOptional(),
})

export type ListTableRowsRequestSchema = z.infer<typeof ListTableRowsRequestSchema>

export const ListTablesRequestSchema = z.object({})

export type ListTablesRequestSchema = z.infer<typeof ListTablesRequestSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
  .min(1)
  .max(256)

export type ResourceArnSchema = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const QueryTableRowsRequestSchema = z.object({
  filterFormula: z.intersection(
    FilterSchema,
    z
      .any()
      .meta({
        description:
          'An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate.',
      }),
  ),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of rows to return in each page of the results.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        }),
    )
    .exactOptional(),
})

export type QueryTableRowsRequestSchema = z.infer<typeof QueryTableRowsRequestSchema>

export const StartTableDataImportJobRequestSchema = z.object({
  dataSource: z.intersection(
    ImportDataSourceSchema,
    z
      .any()
      .meta({
        description:
          ' The source of the data that is being imported. The size of source must be no larger than 100 MB. Source must have no more than 100,000 cells and no more than 1,000 rows. ',
      }),
  ),
  dataFormat: z.intersection(
    ImportSourceDataFormatSchema,
    z
      .any()
      .meta({
        description:
          ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
      }),
  ),
  importOptions: z.intersection(
    ImportOptionsSchema,
    z.any().meta({ description: ' The options for customizing this import request. ' }),
  ),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
  ),
})

export type StartTableDataImportJobRequestSchema = z.infer<
  typeof StartTableDataImportJobRequestSchema
>

export const TagKeysListSchema = z
  .array(TagKeySchema)
  .max(100)
  .meta({ description: 'A list of tag keys' })

export type TagKeysListSchema = z.infer<typeof TagKeysListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagsMapSchema,
    z.any().meta({ description: 'A list of tags to apply to the resource.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const VariableNameSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(255)

export type VariableNameSchema = z.infer<typeof VariableNameSchema>
