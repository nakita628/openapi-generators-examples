import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV4Spreadsheets: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets',
      tags: ['spreadsheets'],
      description: 'Creates a spreadsheet, returning the newly created spreadsheet.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataSourceSchedules: v.optional(
          v.pipe(
            v.array(DataSourceRefreshScheduleSchema),
            v.description('Output only. A list of data source refresh schedules.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataSources: v.optional(
          v.pipe(
            v.array(DataSourceSchema),
            v.description('A list of external data sources connected with the spreadsheet.'),
          ),
        ),
        developerMetadata: v.optional(
          v.pipe(
            v.array(DeveloperMetadataSchema),
            v.description('The developer metadata associated with a spreadsheet.'),
          ),
        ),
        namedRanges: v.optional(
          v.pipe(
            v.array(NamedRangeSchema),
            v.description('The named ranges defined in a spreadsheet.'),
          ),
        ),
        properties: v.optional(SpreadsheetPropertiesSchema),
        sheets: v.optional(
          v.pipe(v.array(SheetSchema), v.description('The sheets that are part of a spreadsheet.')),
        ),
        spreadsheetId: v.optional(
          v.pipe(v.string(), v.description('The ID of the spreadsheet. This field is read-only.')),
        ),
        spreadsheetUrl: v.optional(
          v.pipe(v.string(), v.description('The url of the spreadsheet. This field is read-only.')),
        ),
      }),
    )
    .output(SpreadsheetSchema),
  getV4SpreadsheetsSpreadsheetId: oc
    .route({
      method: 'GET',
      path: '/v4/spreadsheets/{spreadsheetId}',
      tags: ['spreadsheets'],
      description:
        'Returns the spreadsheet at the given ID. The caller must specify the spreadsheet ID. By default, data within grids is not returned. You can include grid data in one of 2 ways: * Specify a [field mask](https://developers.google.com/sheets/api/guides/field-masks) listing your desired fields using the `fields` URL parameter in HTTP * Set the includeGridData URL parameter to true. If a field mask is set, the `includeGridData` parameter is ignored For large spreadsheets, as a best practice, retrieve only the specific spreadsheet fields that you want. To retrieve only subsets of spreadsheet data, use the ranges URL parameter. Ranges are specified using [A1 notation](/sheets/api/guides/concepts#cell). You can define a single cell (for example, `A1`) or multiple cells (for example, `A1:D5`). You can also get cells from other sheets within the same spreadsheet (for example, `Sheet2!A1:C4`) or retrieve multiple ranges at once (for example, `?ranges=A1:D5&ranges=Sheet2!A1:C4`). Limiting the range returns only the portions of the spreadsheet that intersect the requested ranges.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeGridData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ranges: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(SpreadsheetSchema),
  getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId: oc
    .route({
      method: 'GET',
      path: '/v4/spreadsheets/{spreadsheetId}/developerMetadata/{metadataId}',
      tags: ['spreadsheets'],
      description:
        "Returns the developer metadata with the specified ID. The caller must specify the spreadsheet ID and the developer metadata's unique metadataId.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        metadataId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(DeveloperMetadataSchema),
  postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/developerMetadata:search',
      tags: ['spreadsheets'],
      description:
        'Returns all developer metadata matching the specified DataFilter. If the provided DataFilter represents a DeveloperMetadataLookup object, this will return all DeveloperMetadata entries selected by it. If the DataFilter represents a location in a spreadsheet, this will return all developer metadata associated with locations intersecting that region.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataFilters: v.optional(
          v.pipe(
            v.array(DataFilterSchema),
            v.description(
              'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
            ),
          ),
        ),
      }),
    )
    .output(SearchDeveloperMetadataResponseSchema),
  postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyTo: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/sheets/{sheetId}:copyTo',
      tags: ['spreadsheets'],
      description:
        'Copies a single sheet from a spreadsheet to another spreadsheet. Returns the properties of the newly created sheet.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        sheetId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        destinationSpreadsheetId: v.optional(
          v.pipe(v.string(), v.description('The ID of the spreadsheet to copy the sheet to.')),
        ),
      }),
    )
    .output(SheetPropertiesSchema),
  getV4SpreadsheetsSpreadsheetIdValuesRange: oc
    .route({
      method: 'GET',
      path: '/v4/spreadsheets/{spreadsheetId}/values/{range}',
      tags: ['spreadsheets'],
      description:
        'Returns a range of values from a spreadsheet. The caller must specify the spreadsheet ID and a range.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        range: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dateTimeRenderOption: v.optional(v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING'])),
        majorDimension: v.optional(v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])),
        valueRenderOption: v.optional(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
        ),
      }),
    )
    .output(ValueRangeSchema),
  putV4SpreadsheetsSpreadsheetIdValuesRange: oc
    .route({
      method: 'PUT',
      path: '/v4/spreadsheets/{spreadsheetId}/values/{range}',
      tags: ['spreadsheets'],
      description:
        'Sets values in a range of a spreadsheet. The caller must specify the spreadsheet ID, range, and a valueInputOption.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        range: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeValuesInResponse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        responseDateTimeRenderOption: v.optional(v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING'])),
        responseValueRenderOption: v.optional(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
        ),
        valueInputOption: v.optional(
          v.picklist(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
        ),
        majorDimension: v.optional(
          v.pipe(
            v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
            v.description(
              'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
            ),
          ),
        ),
        values: v.optional(
          v.pipe(
            v.array(v.array(v.any())),
            v.description(
              'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateValuesResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesRangeAppend: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values/{range}:append',
      tags: ['spreadsheets'],
      description:
        'Appends values to a spreadsheet. The input range is used to search for existing data and find a "table" within that range. Values will be appended to the next row of the table, starting with the first column of the table. See the [guide](/sheets/api/guides/values#appending_values) and [sample code](/sheets/api/samples/writing#append_values) for specific details of how tables are detected and data is appended. The caller must specify the spreadsheet ID, range, and a valueInputOption. The `valueInputOption` only controls how the input data will be added to the sheet (column-wise or row-wise), it does not influence what cell the data starts being written to.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        range: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeValuesInResponse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        insertDataOption: v.optional(v.picklist(['OVERWRITE', 'INSERT_ROWS'])),
        responseDateTimeRenderOption: v.optional(v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING'])),
        responseValueRenderOption: v.optional(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
        ),
        valueInputOption: v.optional(
          v.picklist(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
        ),
        majorDimension: v.optional(
          v.pipe(
            v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
            v.description(
              'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
            ),
          ),
        ),
        values: v.optional(
          v.pipe(
            v.array(v.array(v.any())),
            v.description(
              'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
            ),
          ),
        ),
      }),
    )
    .output(AppendValuesResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesRangeClear: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values/{range}:clear',
      tags: ['spreadsheets'],
      description:
        'Clears values from a spreadsheet. The caller must specify the spreadsheet ID and range. Only values are cleared -- all other properties of the cell (such as formatting, data validation, etc..) are kept.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        range: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ClearValuesResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClear: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values:batchClear',
      tags: ['spreadsheets'],
      description:
        'Clears one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more ranges. Only values are cleared -- all other properties of the cell (such as formatting and data validation) are kept.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ranges: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
            ),
          ),
        ),
      }),
    )
    .output(BatchClearValuesResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values:batchClearByDataFilter',
      tags: ['spreadsheets'],
      description:
        'Clears one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more DataFilters. Ranges matching any of the specified data filters will be cleared. Only values are cleared -- all other properties of the cell (such as formatting, data validation, etc..) are kept.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataFilters: v.optional(
          v.pipe(
            v.array(DataFilterSchema),
            v.description('The DataFilters used to determine which ranges to clear.'),
          ),
        ),
      }),
    )
    .output(BatchClearValuesByDataFilterResponseSchema),
  getV4SpreadsheetsSpreadsheetIdValuesBatchGet: oc
    .route({
      method: 'GET',
      path: '/v4/spreadsheets/{spreadsheetId}/values:batchGet',
      tags: ['spreadsheets'],
      description:
        'Returns one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more ranges.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dateTimeRenderOption: v.optional(v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING'])),
        majorDimension: v.optional(v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])),
        ranges: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        valueRenderOption: v.optional(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
        ),
      }),
    )
    .output(BatchGetValuesResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values:batchGetByDataFilter',
      tags: ['spreadsheets'],
      description:
        'Returns one or more ranges of values that match the specified data filters. The caller must specify the spreadsheet ID and one or more DataFilters. Ranges that match any of the data filters in the request will be returned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataFilters: v.optional(
          v.pipe(
            v.array(DataFilterSchema),
            v.description(
              'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
            ),
          ),
        ),
        dateTimeRenderOption: v.optional(
          v.pipe(
            v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING']),
            v.description(
              'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
            ),
          ),
        ),
        majorDimension: v.optional(
          v.pipe(
            v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
            v.description(
              'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
            ),
          ),
        ),
        valueRenderOption: v.optional(
          v.pipe(
            v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
            v.description(
              'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
            ),
          ),
        ),
      }),
    )
    .output(BatchGetValuesByDataFilterResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values:batchUpdate',
      tags: ['spreadsheets'],
      description:
        'Sets values in one or more ranges of a spreadsheet. The caller must specify the spreadsheet ID, a valueInputOption, and one or more ValueRanges.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        data: v.optional(
          v.pipe(
            v.array(ValueRangeSchema),
            v.description('The new values to apply to the spreadsheet.'),
          ),
        ),
        includeValuesInResponse: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
            ),
          ),
        ),
        responseDateTimeRenderOption: v.optional(
          v.pipe(
            v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING']),
            v.description(
              'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
            ),
          ),
        ),
        responseValueRenderOption: v.optional(
          v.pipe(
            v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
            v.description(
              'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
            ),
          ),
        ),
        valueInputOption: v.optional(
          v.pipe(
            v.picklist(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
            v.description('How the input data should be interpreted.'),
          ),
        ),
      }),
    )
    .output(BatchUpdateValuesResponseSchema),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}/values:batchUpdateByDataFilter',
      tags: ['spreadsheets'],
      description:
        'Sets values in one or more ranges of a spreadsheet. The caller must specify the spreadsheet ID, a valueInputOption, and one or more DataFilterValueRanges.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        data: v.optional(
          v.pipe(
            v.array(DataFilterValueRangeSchema),
            v.description(
              'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
            ),
          ),
        ),
        includeValuesInResponse: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
            ),
          ),
        ),
        responseDateTimeRenderOption: v.optional(
          v.pipe(
            v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING']),
            v.description(
              'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
            ),
          ),
        ),
        responseValueRenderOption: v.optional(
          v.pipe(
            v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
            v.description(
              'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
            ),
          ),
        ),
        valueInputOption: v.optional(
          v.pipe(
            v.picklist(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
            v.description('How the input data should be interpreted.'),
          ),
        ),
      }),
    )
    .output(BatchUpdateValuesByDataFilterResponseSchema),
  postV4SpreadsheetsSpreadsheetIdBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}:batchUpdate',
      tags: ['spreadsheets'],
      description:
        'Applies one or more updates to the spreadsheet. Each request is validated before being applied. If any request is not valid then the entire request will fail and nothing will be applied. Some requests have replies to give you some information about how they are applied. The replies will mirror the requests. For example, if you applied 4 updates and the 3rd one had a reply, then the response will have 2 empty replies, the actual reply, and another empty reply, in that order. Due to the collaborative nature of spreadsheets, it is not guaranteed that the spreadsheet will reflect exactly your changes after this completes, however it is guaranteed that the updates in the request will be applied together atomically. Your changes may be altered with respect to collaborator changes. If there are no collaborators, the spreadsheet should reflect your changes.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeSpreadsheetInResponse: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the update response should include the spreadsheet resource.',
            ),
          ),
        ),
        requests: v.optional(
          v.pipe(
            v.array(RequestSchema),
            v.description(
              'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
            ),
          ),
        ),
        responseIncludeGridData: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
            ),
          ),
        ),
        responseRanges: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
            ),
          ),
        ),
      }),
    )
    .output(BatchUpdateSpreadsheetResponseSchema),
  postV4SpreadsheetsSpreadsheetIdGetByDataFilter: oc
    .route({
      method: 'POST',
      path: '/v4/spreadsheets/{spreadsheetId}:getByDataFilter',
      tags: ['spreadsheets'],
      description:
        'Returns the spreadsheet at the given ID. The caller must specify the spreadsheet ID. This method differs from GetSpreadsheet in that it allows selecting which subsets of spreadsheet data to return by specifying a dataFilters parameter. Multiple DataFilters can be specified. Specifying one or more data filters returns the portions of the spreadsheet that intersect ranges matched by any of the filters. By default, data within grids is not returned. You can include grid data one of 2 ways: * Specify a [field mask](https://developers.google.com/sheets/api/guides/field-masks) listing your desired fields using the `fields` URL parameter in HTTP * Set the includeGridData parameter to true. If a field mask is set, the `includeGridData` parameter is ignored For large spreadsheets, as a best practice, retrieve only the specific spreadsheet fields that you want.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        spreadsheetId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataFilters: v.optional(
          v.pipe(
            v.array(DataFilterSchema),
            v.description(
              'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
            ),
          ),
        ),
        includeGridData: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
            ),
          ),
        ),
      }),
    )
    .output(SpreadsheetSchema),
}
