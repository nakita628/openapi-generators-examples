import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AvailabilitySchema,
  ConversionListSchema,
  ConversionSchema,
  IdMappingFileSchema,
  ReportApiColumnSpecSchema,
  ReportSchema,
  SavedColumnListSchema,
  UpdateAvailabilityResponseSchema,
} from './components'

export const contract = {
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion: oc
    .route({
      method: 'GET',
      path: '/doubleclicksearch/v2/agency/{agencyId}/advertiser/{advertiserId}/engine/{engineAccountId}/conversion',
      tags: ['conversion'],
      description: 'Retrieves a list of conversions from a DoubleClick Search engine account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        agencyId: type('string'),
        advertiserId: type('string'),
        engineAccountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        rowCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        startRow: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adGroupId?': type('string'),
        'adId?': type('string'),
        'campaignId?': type('string'),
        'criterionId?': type('string'),
        'customerId?': type('string'),
      }),
    )
    .output(ConversionListSchema),
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping: oc
    .route({
      method: 'GET',
      path: '/doubleclicksearch/v2/agency/{agencyId}/advertiser/{advertiserId}/idmapping',
      tags: ['reports'],
      description:
        'Downloads a csv file(encoded in UTF-8) that contains ID mappings between legacy SA360 and new SA360. The file includes all children entities of the given advertiser(e.g. engine accounts, campaigns, ad groups, etc.) that exist in both legacy SA360 and new SA360.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        agencyId: type('string'),
        advertiserId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(IdMappingFileSchema),
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns: oc
    .route({
      method: 'GET',
      path: '/doubleclicksearch/v2/agency/{agencyId}/advertiser/{advertiserId}/savedcolumns',
      tags: ['savedColumns'],
      description: 'Retrieve the list of saved columns for a specified advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        agencyId: type('string'),
        advertiserId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(SavedColumnListSchema),
  postDoubleclicksearchV2Conversion: oc
    .route({
      method: 'POST',
      path: '/doubleclicksearch/v2/conversion',
      tags: ['conversion'],
      description: 'Inserts a batch of new conversions into DoubleClick Search.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'conversion?': type(ConversionSchema).array().describe('The conversions being requested.'),
        'kind?': type('string').describe(
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
        ),
      }),
    )
    .output(ConversionListSchema),
  putDoubleclicksearchV2Conversion: oc
    .route({
      method: 'PUT',
      path: '/doubleclicksearch/v2/conversion',
      tags: ['conversion'],
      description: 'Updates a batch of conversions in DoubleClick Search.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'conversion?': type(ConversionSchema).array().describe('The conversions being requested.'),
        'kind?': type('string').describe(
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
        ),
      }),
    )
    .output(ConversionListSchema),
  postDoubleclicksearchV2ConversionUpdateAvailability: oc
    .route({
      method: 'POST',
      path: '/doubleclicksearch/v2/conversion/updateAvailability',
      tags: ['conversion'],
      description:
        'Updates the availabilities of a batch of floodlight activities in DoubleClick Search.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'availabilities?': type(AvailabilitySchema)
          .array()
          .describe('The availabilities being requested.'),
      }),
    )
    .output(UpdateAvailabilityResponseSchema),
  getDoubleclicksearchV2CustomerCustomerIdConversion: oc
    .route({
      method: 'GET',
      path: '/doubleclicksearch/v2/customer/{customerId}/conversion',
      tags: ['conversion'],
      description: 'Retrieves a list of conversions from a DoubleClick Search engine account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        customerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        rowCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        startRow: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adGroupId?': type('string'),
        'adId?': type('string'),
        'advertiserId?': type('string'),
        'agencyId?': type('string'),
        'campaignId?': type('string'),
        'criterionId?': type('string'),
        'engineAccountId?': type('string'),
      }),
    )
    .output(ConversionListSchema),
  postDoubleclicksearchV2Reports: oc
    .route({
      method: 'POST',
      path: '/doubleclicksearch/v2/reports',
      tags: ['reports'],
      description: 'Inserts a report request into the reporting system.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'columns?': type(ReportApiColumnSpecSchema)
          .array()
          .describe(
            'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
          ),
        'downloadFormat?': type('string').describe(
          'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
        ),
        'filters?': type(
          type({
            'column?': ReportApiColumnSpecSchema.describe(
              'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
            ),
            'operator?': type('string').describe(
              'Operator to use in the filter. See the filter reference for a list of available operators.',
            ),
            'values?': type('unknown[]').describe(
              'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
            ),
          }),
        )
          .array()
          .describe(
            'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
          ),
        'includeDeletedEntities?': type('boolean').describe(
          'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
        ),
        'includeRemovedEntities?': type('boolean').describe(
          'Determines if removed entities should be included in the report. Defaults to `false`.',
        ),
        'maxRowsPerFile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
        ),
        'orderBy?': type(
          type({
            'column?': ReportApiColumnSpecSchema.describe(
              'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
            ),
            'sortOrder?': type('string').describe(
              'The sort direction, which is either `ascending` or `descending`.',
            ),
          }),
        )
          .array()
          .describe(
            'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
          ),
        'reportScope?': type({
          'adGroupId?': type('string').describe('DS ad group ID.'),
          'adId?': type('string').describe('DS ad ID.'),
          'advertiserId?': type('string').describe('DS advertiser ID.'),
          'agencyId?': type('string').describe('DS agency ID.'),
          'campaignId?': type('string').describe('DS campaign ID.'),
          'engineAccountId?': type('string').describe('DS engine account ID.'),
          'keywordId?': type('string').describe('DS keyword ID.'),
        }).describe(
          'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
        ),
        'reportType?': type('string').describe(
          'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
        ),
        'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
        ),
        'startRow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
        ),
        'statisticsCurrency?': type('string').describe(
          'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
        ),
        'timeRange?': type({
          'changedAttributesSinceTimestamp?': type('string').describe(
            'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
          ),
          'changedMetricsSinceTimestamp?': type('string').describe(
            'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
          ),
          'endDate?': type('string').describe('Inclusive date in YYYY-MM-DD format.'),
          'startDate?': type('string').describe('Inclusive date in YYYY-MM-DD format.'),
        }).describe(
          'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
        ),
        'verifySingleTimeZone?': type('boolean').describe(
          'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
        ),
      }),
    )
    .output(ReportSchema),
  postDoubleclicksearchV2ReportsGenerate: oc
    .route({
      method: 'POST',
      path: '/doubleclicksearch/v2/reports/generate',
      tags: ['reports'],
      description: 'Generates and returns a report immediately.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'columns?': type(ReportApiColumnSpecSchema)
          .array()
          .describe(
            'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
          ),
        'downloadFormat?': type('string').describe(
          'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
        ),
        'filters?': type(
          type({
            'column?': ReportApiColumnSpecSchema.describe(
              'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
            ),
            'operator?': type('string').describe(
              'Operator to use in the filter. See the filter reference for a list of available operators.',
            ),
            'values?': type('unknown[]').describe(
              'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
            ),
          }),
        )
          .array()
          .describe(
            'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
          ),
        'includeDeletedEntities?': type('boolean').describe(
          'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
        ),
        'includeRemovedEntities?': type('boolean').describe(
          'Determines if removed entities should be included in the report. Defaults to `false`.',
        ),
        'maxRowsPerFile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
        ),
        'orderBy?': type(
          type({
            'column?': ReportApiColumnSpecSchema.describe(
              'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
            ),
            'sortOrder?': type('string').describe(
              'The sort direction, which is either `ascending` or `descending`.',
            ),
          }),
        )
          .array()
          .describe(
            'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
          ),
        'reportScope?': type({
          'adGroupId?': type('string').describe('DS ad group ID.'),
          'adId?': type('string').describe('DS ad ID.'),
          'advertiserId?': type('string').describe('DS advertiser ID.'),
          'agencyId?': type('string').describe('DS agency ID.'),
          'campaignId?': type('string').describe('DS campaign ID.'),
          'engineAccountId?': type('string').describe('DS engine account ID.'),
          'keywordId?': type('string').describe('DS keyword ID.'),
        }).describe(
          'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
        ),
        'reportType?': type('string').describe(
          'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
        ),
        'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
        ),
        'startRow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
        ),
        'statisticsCurrency?': type('string').describe(
          'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
        ),
        'timeRange?': type({
          'changedAttributesSinceTimestamp?': type('string').describe(
            'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
          ),
          'changedMetricsSinceTimestamp?': type('string').describe(
            'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
          ),
          'endDate?': type('string').describe('Inclusive date in YYYY-MM-DD format.'),
          'startDate?': type('string').describe('Inclusive date in YYYY-MM-DD format.'),
        }).describe(
          'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
        ),
        'verifySingleTimeZone?': type('boolean').describe(
          'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
        ),
      }),
    )
    .output(ReportSchema),
  getDoubleclicksearchV2ReportsReportId: oc
    .route({
      method: 'GET',
      path: '/doubleclicksearch/v2/reports/{reportId}',
      tags: ['reports'],
      description: 'Polls for the status of a report request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        reportId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ReportSchema),
  getDoubleclicksearchV2ReportsReportIdFilesReportFragment: oc
    .route({
      method: 'GET',
      path: '/doubleclicksearch/v2/reports/{reportId}/files/{reportFragment}',
      tags: ['reports'],
      description: 'Downloads a report file encoded in UTF-8.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        reportId: type('string'),
        reportFragment: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    ),
}
