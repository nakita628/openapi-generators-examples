import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  postV4Spreadsheets: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dataSourceSchedules: v.pipe(
            v.array(DataSourceRefreshScheduleSchema),
            v.description('Output only. A list of data source refresh schedules.'),
            v.metadata({ readOnly: true }),
          ),
          dataSources: v.pipe(
            v.array(DataSourceSchema),
            v.description('A list of external data sources connected with the spreadsheet.'),
          ),
          developerMetadata: v.pipe(
            v.array(DeveloperMetadataSchema),
            v.description('The developer metadata associated with a spreadsheet.'),
          ),
          namedRanges: v.pipe(
            v.array(NamedRangeSchema),
            v.description('The named ranges defined in a spreadsheet.'),
          ),
          properties: v.pipe(
            SpreadsheetPropertiesSchema,
            v.description('Overall properties of a spreadsheet.'),
          ),
          sheets: v.pipe(
            v.array(SheetSchema),
            v.description('The sheets that are part of a spreadsheet.'),
          ),
          spreadsheetId: v.pipe(
            v.string(),
            v.description('The ID of the spreadsheet. This field is read-only.'),
          ),
          spreadsheetUrl: v.pipe(
            v.string(),
            v.description('The url of the spreadsheet. This field is read-only.'),
          ),
        }),
      ),
    )
    .output(SpreadsheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        includeGridData: v.optional(v.boolean()),
        ranges: v.optional(v.array(v.string())),
      }),
    )
    .output(SpreadsheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        metadataId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DeveloperMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(SearchDeveloperMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyTo: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        sheetId: v.pipe(v.number(), v.integer()),
        destinationSpreadsheetId: v.optional(
          v.pipe(v.string(), v.description('The ID of the spreadsheet to copy the sheet to.')),
        ),
      }),
    )
    .output(SheetPropertiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        range: v.string(),
        dateTimeRenderOption: v.optional(v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING'])),
        majorDimension: v.optional(v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])),
        valueRenderOption: v.optional(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
        ),
      }),
    )
    .output(ValueRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        range: v.string(),
        includeValuesInResponse: v.optional(v.boolean()),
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
    .output(UpdateValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeAppend: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        range: v.string(),
        includeValuesInResponse: v.optional(v.boolean()),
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
    .output(AppendValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeClear: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        range: v.string(),
      }),
    )
    .output(ClearValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClear: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(BatchClearValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        dataFilters: v.optional(
          v.pipe(
            v.array(DataFilterSchema),
            v.description('The DataFilters used to determine which ranges to clear.'),
          ),
        ),
      }),
    )
    .output(BatchClearValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesBatchGet: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
        dateTimeRenderOption: v.optional(v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING'])),
        majorDimension: v.optional(v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'])),
        ranges: v.optional(v.array(v.string())),
        valueRenderOption: v.optional(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
        ),
      }),
    )
    .output(BatchGetValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(BatchGetValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(BatchUpdateValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(BatchUpdateValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdBatchUpdate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(BatchUpdateSpreadsheetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdGetByDataFilter: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        spreadsheetId: v.string(),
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
    .output(SpreadsheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
