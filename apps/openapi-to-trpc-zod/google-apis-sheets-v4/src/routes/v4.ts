import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v4Router = t.router({
  postV4Spreadsheets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        properties: SpreadsheetPropertiesSchema.meta({
          description: 'Overall properties of a spreadsheet.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        includeGridData: z.boolean().exactOptional(),
        ranges: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SpreadsheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        metadataId: z.int(),
      }),
    )
    .output(DeveloperMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyTo: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        sheetId: z.int(),
        destinationSpreadsheetId: z
          .string()
          .meta({ description: 'The ID of the spreadsheet to copy the sheet to.' })
          .exactOptional(),
      }),
    )
    .output(SheetPropertiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        range: z.string(),
        dateTimeRenderOption: z.enum(['SERIAL_NUMBER', 'FORMATTED_STRING']).exactOptional(),
        majorDimension: z.enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).exactOptional(),
        valueRenderOption: z
          .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
          .exactOptional(),
      }),
    )
    .output(ValueRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        range: z.string(),
        includeValuesInResponse: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeAppend: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        range: z.string(),
        includeValuesInResponse: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeClear: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        range: z.string(),
      }),
    )
    .output(ClearValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClear: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        dataFilters: z
          .array(DataFilterSchema)
          .meta({ description: 'The DataFilters used to determine which ranges to clear.' })
          .exactOptional(),
      }),
    )
    .output(BatchClearValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        dateTimeRenderOption: z.enum(['SERIAL_NUMBER', 'FORMATTED_STRING']).exactOptional(),
        majorDimension: z.enum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).exactOptional(),
        ranges: z.array(z.string()).exactOptional(),
        valueRenderOption: z
          .enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
          .exactOptional(),
      }),
    )
    .output(BatchGetValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdBatchUpdate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
        includeSpreadsheetInResponse: z
          .boolean()
          .meta({
            description:
              'Determines if the update response should include the spreadsheet resource.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdGetByDataFilter: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        spreadsheetId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
