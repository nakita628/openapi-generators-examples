import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        agencyId: z.string(),
        advertiserId: z.string(),
        engineAccountId: z.string(),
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
        endDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        rowCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        ),
        startDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        startRow: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        adGroupId: z.string().exactOptional(),
        adId: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        criterionId: z.string().exactOptional(),
        customerId: z.string().exactOptional(),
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
      z.object({
        agencyId: z.string(),
        advertiserId: z.string(),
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
      z.object({
        agencyId: z.string(),
        advertiserId: z.string(),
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
        conversion: z
          .array(ConversionSchema)
          .meta({ description: 'The conversions being requested.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
          })
          .exactOptional(),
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
        conversion: z
          .array(ConversionSchema)
          .meta({ description: 'The conversions being requested.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
          })
          .exactOptional(),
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
        availabilities: z
          .array(AvailabilitySchema)
          .meta({ description: 'The availabilities being requested.' })
          .exactOptional(),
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
      z.object({
        customerId: z.string(),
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
        endDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        rowCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        ),
        startDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        startRow: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        adGroupId: z.string().exactOptional(),
        adId: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        agencyId: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        criterionId: z.string().exactOptional(),
        engineAccountId: z.string().exactOptional(),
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
        columns: z
          .array(ReportApiColumnSpecSchema)
          .meta({
            description:
              'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
          })
          .exactOptional(),
        downloadFormat: z
          .string()
          .meta({
            description:
              'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
          })
          .exactOptional(),
        filters: z
          .array(
            z.object({
              column: ReportApiColumnSpecSchema.meta({
                description:
                  'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
              }).exactOptional(),
              operator: z
                .string()
                .meta({
                  description:
                    'Operator to use in the filter. See the filter reference for a list of available operators.',
                })
                .exactOptional(),
              values: z
                .array(z.any())
                .meta({
                  description:
                    'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
          })
          .exactOptional(),
        includeDeletedEntities: z
          .boolean()
          .meta({
            description:
              'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
          })
          .exactOptional(),
        includeRemovedEntities: z
          .boolean()
          .meta({
            description:
              'Determines if removed entities should be included in the report. Defaults to `false`.',
          })
          .exactOptional(),
        maxRowsPerFile: z
          .int32()
          .meta({
            description:
              'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
          })
          .exactOptional(),
        orderBy: z
          .array(
            z.object({
              column: ReportApiColumnSpecSchema.meta({
                description:
                  'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
              }).exactOptional(),
              sortOrder: z
                .string()
                .meta({
                  description: 'The sort direction, which is either `ascending` or `descending`.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
          })
          .exactOptional(),
        reportScope: z
          .object({
            adGroupId: z.string().meta({ description: 'DS ad group ID.' }).exactOptional(),
            adId: z.string().meta({ description: 'DS ad ID.' }).exactOptional(),
            advertiserId: z.string().meta({ description: 'DS advertiser ID.' }).exactOptional(),
            agencyId: z.string().meta({ description: 'DS agency ID.' }).exactOptional(),
            campaignId: z.string().meta({ description: 'DS campaign ID.' }).exactOptional(),
            engineAccountId: z
              .string()
              .meta({ description: 'DS engine account ID.' })
              .exactOptional(),
            keywordId: z.string().meta({ description: 'DS keyword ID.' }).exactOptional(),
          })
          .meta({
            description:
              'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
          })
          .exactOptional(),
        reportType: z
          .string()
          .meta({
            description:
              'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
          })
          .exactOptional(),
        rowCount: z
          .int32()
          .meta({
            description:
              'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
          })
          .exactOptional(),
        startRow: z
          .int32()
          .meta({
            description:
              'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
          })
          .exactOptional(),
        statisticsCurrency: z
          .string()
          .meta({
            description:
              'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
          })
          .exactOptional(),
        timeRange: z
          .object({
            changedAttributesSinceTimestamp: z
              .string()
              .meta({
                description:
                  'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
              })
              .exactOptional(),
            changedMetricsSinceTimestamp: z
              .string()
              .meta({
                description:
                  'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
              })
              .exactOptional(),
            endDate: z
              .string()
              .meta({ description: 'Inclusive date in YYYY-MM-DD format.' })
              .exactOptional(),
            startDate: z
              .string()
              .meta({ description: 'Inclusive date in YYYY-MM-DD format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
          })
          .exactOptional(),
        verifySingleTimeZone: z
          .boolean()
          .meta({
            description:
              'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
          })
          .exactOptional(),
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
        columns: z
          .array(ReportApiColumnSpecSchema)
          .meta({
            description:
              'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
          })
          .exactOptional(),
        downloadFormat: z
          .string()
          .meta({
            description:
              'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
          })
          .exactOptional(),
        filters: z
          .array(
            z.object({
              column: ReportApiColumnSpecSchema.meta({
                description:
                  'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
              }).exactOptional(),
              operator: z
                .string()
                .meta({
                  description:
                    'Operator to use in the filter. See the filter reference for a list of available operators.',
                })
                .exactOptional(),
              values: z
                .array(z.any())
                .meta({
                  description:
                    'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
          })
          .exactOptional(),
        includeDeletedEntities: z
          .boolean()
          .meta({
            description:
              'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
          })
          .exactOptional(),
        includeRemovedEntities: z
          .boolean()
          .meta({
            description:
              'Determines if removed entities should be included in the report. Defaults to `false`.',
          })
          .exactOptional(),
        maxRowsPerFile: z
          .int32()
          .meta({
            description:
              'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
          })
          .exactOptional(),
        orderBy: z
          .array(
            z.object({
              column: ReportApiColumnSpecSchema.meta({
                description:
                  'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
              }).exactOptional(),
              sortOrder: z
                .string()
                .meta({
                  description: 'The sort direction, which is either `ascending` or `descending`.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
          })
          .exactOptional(),
        reportScope: z
          .object({
            adGroupId: z.string().meta({ description: 'DS ad group ID.' }).exactOptional(),
            adId: z.string().meta({ description: 'DS ad ID.' }).exactOptional(),
            advertiserId: z.string().meta({ description: 'DS advertiser ID.' }).exactOptional(),
            agencyId: z.string().meta({ description: 'DS agency ID.' }).exactOptional(),
            campaignId: z.string().meta({ description: 'DS campaign ID.' }).exactOptional(),
            engineAccountId: z
              .string()
              .meta({ description: 'DS engine account ID.' })
              .exactOptional(),
            keywordId: z.string().meta({ description: 'DS keyword ID.' }).exactOptional(),
          })
          .meta({
            description:
              'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
          })
          .exactOptional(),
        reportType: z
          .string()
          .meta({
            description:
              'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
          })
          .exactOptional(),
        rowCount: z
          .int32()
          .meta({
            description:
              'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
          })
          .exactOptional(),
        startRow: z
          .int32()
          .meta({
            description:
              'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
          })
          .exactOptional(),
        statisticsCurrency: z
          .string()
          .meta({
            description:
              'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
          })
          .exactOptional(),
        timeRange: z
          .object({
            changedAttributesSinceTimestamp: z
              .string()
              .meta({
                description:
                  'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
              })
              .exactOptional(),
            changedMetricsSinceTimestamp: z
              .string()
              .meta({
                description:
                  'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
              })
              .exactOptional(),
            endDate: z
              .string()
              .meta({ description: 'Inclusive date in YYYY-MM-DD format.' })
              .exactOptional(),
            startDate: z
              .string()
              .meta({ description: 'Inclusive date in YYYY-MM-DD format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
          })
          .exactOptional(),
        verifySingleTimeZone: z
          .boolean()
          .meta({
            description:
              'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
          })
          .exactOptional(),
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
      z.object({
        reportId: z.string(),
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
      z.object({
        reportId: z.string(),
        reportFragment: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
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
    ),
}
