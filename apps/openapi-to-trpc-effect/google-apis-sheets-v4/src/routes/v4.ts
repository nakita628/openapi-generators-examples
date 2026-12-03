import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          dataSourceSchedules: Schema.optionalKey(
            Schema.Array(DataSourceRefreshScheduleSchema).annotate({
              description: 'Output only. A list of data source refresh schedules.',
              readOnly: true,
            }),
          ),
          dataSources: Schema.optionalKey(
            Schema.Array(DataSourceSchema).annotate({
              description: 'A list of external data sources connected with the spreadsheet.',
            }),
          ),
          developerMetadata: Schema.optionalKey(
            Schema.Array(DeveloperMetadataSchema).annotate({
              description: 'The developer metadata associated with a spreadsheet.',
            }),
          ),
          namedRanges: Schema.optionalKey(
            Schema.Array(NamedRangeSchema).annotate({
              description: 'The named ranges defined in a spreadsheet.',
            }),
          ),
          properties: Schema.optionalKey(
            SpreadsheetPropertiesSchema.annotate({
              description: 'Overall properties of a spreadsheet.',
            }),
          ),
          sheets: Schema.optionalKey(
            Schema.Array(SheetSchema).annotate({
              description: 'The sheets that are part of a spreadsheet.',
            }),
          ),
          spreadsheetId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the spreadsheet. This field is read-only.',
            }),
          ),
          spreadsheetUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url of the spreadsheet. This field is read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpreadsheetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          includeGridData: Schema.optionalKey(Schema.Boolean),
          ranges: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpreadsheetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          metadataId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeveloperMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          dataFilters: Schema.optionalKey(
            Schema.Array(DataFilterSchema).annotate({
              description:
                'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchDeveloperMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          sheetId: Schema.Number.check(Schema.isInt()),
          destinationSpreadsheetId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the spreadsheet to copy the sheet to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SheetPropertiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          range: Schema.String,
          dateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          ),
          majorDimension: Schema.optionalKey(
            Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          ),
          valueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValueRangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          range: Schema.String,
          includeValuesInResponse: Schema.optionalKey(Schema.Boolean),
          responseDateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          ),
          responseValueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          ),
          valueInputOption: Schema.optionalKey(
            Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
          ),
          majorDimension: Schema.optionalKey(
            Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
              description:
                'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
            }),
          ),
          values: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Unknown)).annotate({
              description:
                'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeAppend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          range: Schema.String,
          includeValuesInResponse: Schema.optionalKey(Schema.Boolean),
          insertDataOption: Schema.optionalKey(Schema.Literals(['OVERWRITE', 'INSERT_ROWS'])),
          responseDateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          ),
          responseValueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          ),
          valueInputOption: Schema.optionalKey(
            Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
          ),
          majorDimension: Schema.optionalKey(
            Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
              description:
                'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
            }),
          ),
          values: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Unknown)).annotate({
              description:
                'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppendValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          range: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClearValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          ranges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchClearValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          dataFilters: Schema.optionalKey(
            Schema.Array(DataFilterSchema).annotate({
              description: 'The DataFilters used to determine which ranges to clear.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchClearValuesByDataFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          dateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          ),
          majorDimension: Schema.optionalKey(
            Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          ),
          ranges: Schema.optionalKey(Schema.Array(Schema.String)),
          valueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetValuesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          dataFilters: Schema.optionalKey(
            Schema.Array(DataFilterSchema).annotate({
              description:
                'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
            }),
          ),
          dateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']).annotate({
              description:
                'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
            }),
          ),
          majorDimension: Schema.optionalKey(
            Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
              description:
                'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
            }),
          ),
          valueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']).annotate({
              description:
                'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetValuesByDataFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          data: Schema.optionalKey(
            Schema.Array(ValueRangeSchema).annotate({
              description: 'The new values to apply to the spreadsheet.',
            }),
          ),
          includeValuesInResponse: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
            }),
          ),
          responseDateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']).annotate({
              description:
                'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
            }),
          ),
          responseValueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']).annotate({
              description:
                'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
            }),
          ),
          valueInputOption: Schema.optionalKey(
            Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']).annotate({
              description: 'How the input data should be interpreted.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          data: Schema.optionalKey(
            Schema.Array(DataFilterValueRangeSchema).annotate({
              description:
                'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
            }),
          ),
          includeValuesInResponse: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
            }),
          ),
          responseDateTimeRenderOption: Schema.optionalKey(
            Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']).annotate({
              description:
                'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
            }),
          ),
          responseValueRenderOption: Schema.optionalKey(
            Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']).annotate({
              description:
                'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
            }),
          ),
          valueInputOption: Schema.optionalKey(
            Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']).annotate({
              description: 'How the input data should be interpreted.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateValuesByDataFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          includeSpreadsheetInResponse: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the update response should include the spreadsheet resource.',
            }),
          ),
          requests: Schema.optionalKey(
            Schema.Array(RequestSchema).annotate({
              description:
                'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
            }),
          ),
          responseIncludeGridData: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
            }),
          ),
          responseRanges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateSpreadsheetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdGetByDataFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          spreadsheetId: Schema.String,
          dataFilters: Schema.optionalKey(
            Schema.Array(DataFilterSchema).annotate({
              description:
                'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
            }),
          ),
          includeGridData: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpreadsheetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
