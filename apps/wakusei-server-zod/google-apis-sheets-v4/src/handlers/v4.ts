import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AppendValuesResponseSchema,
  BatchClearValuesByDataFilterResponseSchema,
  BatchClearValuesResponseSchema,
  BatchGetValuesByDataFilterResponseSchema,
  BatchGetValuesResponseSchema,
  BatchUpdateSpreadsheetResponseSchema,
  BatchUpdateValuesByDataFilterResponseSchema,
  BatchUpdateValuesResponseSchema,
  ClearValuesResponseSchema,
  DataFilterSchema,
  DataFilterValueRangeSchema,
  DataSourceRefreshScheduleSchema,
  DataSourceSchema,
  DeveloperMetadataSchema,
  NamedRangeSchema,
  RequestSchema,
  SearchDeveloperMetadataResponseSchema,
  SheetPropertiesSchema,
  SheetSchema,
  SpreadsheetPropertiesSchema,
  SpreadsheetSchema,
  UpdateValuesResponseSchema,
  ValueRangeSchema,
} from '../components'

export const postV4Spreadsheets = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets',
    tags: ['spreadsheets'],
    description: 'Creates a spreadsheet, returning the newly created spreadsheet.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dataSourceSchedules: z
        .array(DataSourceRefreshScheduleSchema)
        .meta({
          description: 'Output only. A list of data source refresh schedules.',
          readOnly: true,
        })
        .exactOptional(),
      dataSources: z
        .array(DataSourceSchema)
        .meta({ description: 'A list of external data sources connected with the spreadsheet.' })
        .exactOptional(),
      developerMetadata: z
        .array(DeveloperMetadataSchema)
        .meta({ description: 'The developer metadata associated with a spreadsheet.' })
        .exactOptional(),
      namedRanges: z
        .array(NamedRangeSchema)
        .meta({ description: 'The named ranges defined in a spreadsheet.' })
        .exactOptional(),
      properties: SpreadsheetPropertiesSchema.exactOptional(),
      sheets: z
        .array(SheetSchema)
        .meta({ description: 'The sheets that are part of a spreadsheet.' })
        .exactOptional(),
      spreadsheetId: z
        .string()
        .meta({ description: 'The ID of the spreadsheet. This field is read-only.' })
        .exactOptional(),
      spreadsheetUrl: z
        .string()
        .meta({ description: 'The url of the spreadsheet. This field is read-only.' })
        .exactOptional(),
    }),
  )
  .output(SpreadsheetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4SpreadsheetsSpreadsheetId = os
  .route({
    method: 'GET',
    path: '/v4/spreadsheets/{spreadsheetId}',
    tags: ['spreadsheets'],
    description:
      'Returns the spreadsheet at the given ID. The caller must specify the spreadsheet ID. By default, data within grids is not returned. You can include grid data in one of 2 ways: * Specify a [field mask](https://developers.google.com/sheets/api/guides/field-masks) listing your desired fields using the `fields` URL parameter in HTTP * Set the includeGridData URL parameter to true. If a field mask is set, the `includeGridData` parameter is ignored For large spreadsheets, as a best practice, retrieve only the specific spreadsheet fields that you want. To retrieve only subsets of spreadsheet data, use the ranges URL parameter. Ranges are specified using [A1 notation](/sheets/api/guides/concepts#cell). You can define a single cell (for example, `A1`) or multiple cells (for example, `A1:D5`). You can also get cells from other sheets within the same spreadsheet (for example, `Sheet2!A1:C4`) or retrieve multiple ranges at once (for example, `?ranges=A1:D5&ranges=Sheet2!A1:C4`). Limiting the range returns only the portions of the spreadsheet that intersect the requested ranges.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      includeGridData: z.stringbool().exactOptional(),
      ranges: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(SpreadsheetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId = os
  .route({
    method: 'GET',
    path: '/v4/spreadsheets/{spreadsheetId}/developerMetadata/{metadataId}',
    tags: ['spreadsheets'],
    description:
      "Returns the developer metadata with the specified ID. The caller must specify the spreadsheet ID and the developer metadata's unique metadataId.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      metadataId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(DeveloperMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/developerMetadata:search',
    tags: ['spreadsheets'],
    description:
      'Returns all developer metadata matching the specified DataFilter. If the provided DataFilter represents a DeveloperMetadataLookup object, this will return all DeveloperMetadata entries selected by it. If the DataFilter represents a location in a spreadsheet, this will return all developer metadata associated with locations intersecting that region.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dataFilters: z
        .array(DataFilterSchema)
        .meta({
          description:
            'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
        })
        .exactOptional(),
    }),
  )
  .output(SearchDeveloperMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyTo = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/sheets/{sheetId}:copyTo',
    tags: ['spreadsheets'],
    description:
      'Copies a single sheet from a spreadsheet to another spreadsheet. Returns the properties of the newly created sheet.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      sheetId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      destinationSpreadsheetId: z
        .string()
        .meta({ description: 'The ID of the spreadsheet to copy the sheet to.' })
        .exactOptional(),
    }),
  )
  .output(SheetPropertiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4SpreadsheetsSpreadsheetIdValuesRange = os
  .route({
    method: 'GET',
    path: '/v4/spreadsheets/{spreadsheetId}/values/{range}',
    tags: ['spreadsheets'],
    description:
      'Returns a range of values from a spreadsheet. The caller must specify the spreadsheet ID and a range.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      range: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dateTimeRenderOption: z.enum(['SERIAL_NUMBER', 'FORMATTED_STRING']).exactOptional(),
      majorDimension: z.enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).exactOptional(),
      valueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .exactOptional(),
    }),
  )
  .output(ValueRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV4SpreadsheetsSpreadsheetIdValuesRange = os
  .route({
    method: 'PUT',
    path: '/v4/spreadsheets/{spreadsheetId}/values/{range}',
    tags: ['spreadsheets'],
    description:
      'Sets values in a range of a spreadsheet. The caller must specify the spreadsheet ID, range, and a valueInputOption.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      range: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      includeValuesInResponse: z.stringbool().exactOptional(),
      responseDateTimeRenderOption: z.enum(['SERIAL_NUMBER', 'FORMATTED_STRING']).exactOptional(),
      responseValueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .exactOptional(),
      valueInputOption: z
        .enum(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED'])
        .exactOptional(),
      majorDimension: z
        .enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])
        .meta({
          description:
            'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
        })
        .exactOptional(),
      values: z
        .array(z.array(z.any()))
        .meta({
          description:
            'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesRangeAppend = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values/{range}:append',
    tags: ['spreadsheets'],
    description:
      'Appends values to a spreadsheet. The input range is used to search for existing data and find a "table" within that range. Values will be appended to the next row of the table, starting with the first column of the table. See the [guide](/sheets/api/guides/values#appending_values) and [sample code](/sheets/api/samples/writing#append_values) for specific details of how tables are detected and data is appended. The caller must specify the spreadsheet ID, range, and a valueInputOption. The `valueInputOption` only controls how the input data will be added to the sheet (column-wise or row-wise), it does not influence what cell the data starts being written to.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      range: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      includeValuesInResponse: z.stringbool().exactOptional(),
      insertDataOption: z.enum(['OVERWRITE', 'INSERT_ROWS']).exactOptional(),
      responseDateTimeRenderOption: z.enum(['SERIAL_NUMBER', 'FORMATTED_STRING']).exactOptional(),
      responseValueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .exactOptional(),
      valueInputOption: z
        .enum(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED'])
        .exactOptional(),
      majorDimension: z
        .enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])
        .meta({
          description:
            'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
        })
        .exactOptional(),
      values: z
        .array(z.array(z.any()))
        .meta({
          description:
            'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
        })
        .exactOptional(),
    }),
  )
  .output(AppendValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesRangeClear = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values/{range}:clear',
    tags: ['spreadsheets'],
    description:
      'Clears values from a spreadsheet. The caller must specify the spreadsheet ID and range. Only values are cleared -- all other properties of the cell (such as formatting, data validation, etc..) are kept.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      range: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ClearValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesBatchClear = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values:batchClear',
    tags: ['spreadsheets'],
    description:
      'Clears one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more ranges. Only values are cleared -- all other properties of the cell (such as formatting and data validation) are kept.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      ranges: z
        .array(z.string())
        .meta({
          description:
            'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
        })
        .exactOptional(),
    }),
  )
  .output(BatchClearValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values:batchClearByDataFilter',
    tags: ['spreadsheets'],
    description:
      'Clears one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more DataFilters. Ranges matching any of the specified data filters will be cleared. Only values are cleared -- all other properties of the cell (such as formatting, data validation, etc..) are kept.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dataFilters: z
        .array(DataFilterSchema)
        .meta({ description: 'The DataFilters used to determine which ranges to clear.' })
        .exactOptional(),
    }),
  )
  .output(BatchClearValuesByDataFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4SpreadsheetsSpreadsheetIdValuesBatchGet = os
  .route({
    method: 'GET',
    path: '/v4/spreadsheets/{spreadsheetId}/values:batchGet',
    tags: ['spreadsheets'],
    description:
      'Returns one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more ranges.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dateTimeRenderOption: z.enum(['SERIAL_NUMBER', 'FORMATTED_STRING']).exactOptional(),
      majorDimension: z.enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).exactOptional(),
      ranges: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      valueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .exactOptional(),
    }),
  )
  .output(BatchGetValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values:batchGetByDataFilter',
    tags: ['spreadsheets'],
    description:
      'Returns one or more ranges of values that match the specified data filters. The caller must specify the spreadsheet ID and one or more DataFilters. Ranges that match any of the data filters in the request will be returned.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dataFilters: z
        .array(DataFilterSchema)
        .meta({
          description:
            'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
        })
        .exactOptional(),
      dateTimeRenderOption: z
        .enum(['SERIAL_NUMBER', 'FORMATTED_STRING'])
        .meta({
          description:
            'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        })
        .exactOptional(),
      majorDimension: z
        .enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])
        .meta({
          description:
            'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
        })
        .exactOptional(),
      valueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .meta({
          description:
            'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
        })
        .exactOptional(),
    }),
  )
  .output(BatchGetValuesByDataFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values:batchUpdate',
    tags: ['spreadsheets'],
    description:
      'Sets values in one or more ranges of a spreadsheet. The caller must specify the spreadsheet ID, a valueInputOption, and one or more ValueRanges.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      data: z
        .array(ValueRangeSchema)
        .meta({ description: 'The new values to apply to the spreadsheet.' })
        .exactOptional(),
      includeValuesInResponse: z
        .boolean()
        .meta({
          description:
            'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
        })
        .exactOptional(),
      responseDateTimeRenderOption: z
        .enum(['SERIAL_NUMBER', 'FORMATTED_STRING'])
        .meta({
          description:
            'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        })
        .exactOptional(),
      responseValueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .meta({
          description:
            'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        })
        .exactOptional(),
      valueInputOption: z
        .enum(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED'])
        .meta({ description: 'How the input data should be interpreted.' })
        .exactOptional(),
    }),
  )
  .output(BatchUpdateValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}/values:batchUpdateByDataFilter',
    tags: ['spreadsheets'],
    description:
      'Sets values in one or more ranges of a spreadsheet. The caller must specify the spreadsheet ID, a valueInputOption, and one or more DataFilterValueRanges.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      data: z
        .array(DataFilterValueRangeSchema)
        .meta({
          description:
            'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
        })
        .exactOptional(),
      includeValuesInResponse: z
        .boolean()
        .meta({
          description:
            'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
        })
        .exactOptional(),
      responseDateTimeRenderOption: z
        .enum(['SERIAL_NUMBER', 'FORMATTED_STRING'])
        .meta({
          description:
            'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        })
        .exactOptional(),
      responseValueRenderOption: z
        .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
        .meta({
          description:
            'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        })
        .exactOptional(),
      valueInputOption: z
        .enum(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED'])
        .meta({ description: 'How the input data should be interpreted.' })
        .exactOptional(),
    }),
  )
  .output(BatchUpdateValuesByDataFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}:batchUpdate',
    tags: ['spreadsheets'],
    description:
      'Applies one or more updates to the spreadsheet. Each request is validated before being applied. If any request is not valid then the entire request will fail and nothing will be applied. Some requests have replies to give you some information about how they are applied. The replies will mirror the requests. For example, if you applied 4 updates and the 3rd one had a reply, then the response will have 2 empty replies, the actual reply, and another empty reply, in that order. Due to the collaborative nature of spreadsheets, it is not guaranteed that the spreadsheet will reflect exactly your changes after this completes, however it is guaranteed that the updates in the request will be applied together atomically. Your changes may be altered with respect to collaborator changes. If there are no collaborators, the spreadsheet should reflect your changes.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      includeSpreadsheetInResponse: z
        .boolean()
        .meta({
          description: 'Determines if the update response should include the spreadsheet resource.',
        })
        .exactOptional(),
      requests: z
        .array(RequestSchema)
        .meta({
          description:
            'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
        })
        .exactOptional(),
      responseIncludeGridData: z
        .boolean()
        .meta({
          description:
            "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
        })
        .exactOptional(),
      responseRanges: z
        .array(z.string())
        .meta({
          description:
            "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
        })
        .exactOptional(),
    }),
  )
  .output(BatchUpdateSpreadsheetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4SpreadsheetsSpreadsheetIdGetByDataFilter = os
  .route({
    method: 'POST',
    path: '/v4/spreadsheets/{spreadsheetId}:getByDataFilter',
    tags: ['spreadsheets'],
    description:
      'Returns the spreadsheet at the given ID. The caller must specify the spreadsheet ID. This method differs from GetSpreadsheet in that it allows selecting which subsets of spreadsheet data to return by specifying a dataFilters parameter. Multiple DataFilters can be specified. Specifying one or more data filters returns the portions of the spreadsheet that intersect ranges matched by any of the filters. By default, data within grids is not returned. You can include grid data one of 2 ways: * Specify a [field mask](https://developers.google.com/sheets/api/guides/field-masks) listing your desired fields using the `fields` URL parameter in HTTP * Set the includeGridData parameter to true. If a field mask is set, the `includeGridData` parameter is ignored For large spreadsheets, as a best practice, retrieve only the specific spreadsheet fields that you want.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      spreadsheetId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dataFilters: z
        .array(DataFilterSchema)
        .meta({
          description:
            'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
        })
        .exactOptional(),
      includeGridData: z
        .boolean()
        .meta({
          description:
            'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
        })
        .exactOptional(),
    }),
  )
  .output(SpreadsheetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
