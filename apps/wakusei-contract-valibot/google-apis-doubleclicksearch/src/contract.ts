import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        agencyId: v.string(),
        advertiserId: v.string(),
        engineAccountId: v.string(),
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
        endDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        rowCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        startDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        startRow: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        adGroupId: v.optional(v.string()),
        adId: v.optional(v.string()),
        campaignId: v.optional(v.string()),
        criterionId: v.optional(v.string()),
        customerId: v.optional(v.string()),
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
      v.object({
        agencyId: v.string(),
        advertiserId: v.string(),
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
      v.object({
        agencyId: v.string(),
        advertiserId: v.string(),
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
        conversion: v.optional(
          v.pipe(v.array(ConversionSchema), v.description('The conversions being requested.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
            ),
          ),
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
        conversion: v.optional(
          v.pipe(v.array(ConversionSchema), v.description('The conversions being requested.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
            ),
          ),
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
        availabilities: v.optional(
          v.pipe(v.array(AvailabilitySchema), v.description('The availabilities being requested.')),
        ),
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
      v.object({
        customerId: v.string(),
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
        endDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        rowCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        startDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        startRow: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        adGroupId: v.optional(v.string()),
        adId: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        agencyId: v.optional(v.string()),
        campaignId: v.optional(v.string()),
        criterionId: v.optional(v.string()),
        engineAccountId: v.optional(v.string()),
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
        columns: v.optional(
          v.pipe(
            v.array(ReportApiColumnSpecSchema),
            v.description(
              'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
            ),
          ),
        ),
        downloadFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  column: v.pipe(
                    ReportApiColumnSpecSchema,
                    v.description(
                      'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
                    ),
                  ),
                  operator: v.pipe(
                    v.string(),
                    v.description(
                      'Operator to use in the filter. See the filter reference for a list of available operators.',
                    ),
                  ),
                  values: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
            ),
          ),
        ),
        includeDeletedEntities: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
            ),
          ),
        ),
        includeRemovedEntities: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if removed entities should be included in the report. Defaults to `false`.',
            ),
          ),
        ),
        maxRowsPerFile: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
            ),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  column: v.pipe(
                    ReportApiColumnSpecSchema,
                    v.description(
                      'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
                    ),
                  ),
                  sortOrder: v.pipe(
                    v.string(),
                    v.description(
                      'The sort direction, which is either `ascending` or `descending`.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
            ),
          ),
        ),
        reportScope: v.optional(
          v.pipe(
            v.partial(
              v.object({
                adGroupId: v.pipe(v.string(), v.description('DS ad group ID.')),
                adId: v.pipe(v.string(), v.description('DS ad ID.')),
                advertiserId: v.pipe(v.string(), v.description('DS advertiser ID.')),
                agencyId: v.pipe(v.string(), v.description('DS agency ID.')),
                campaignId: v.pipe(v.string(), v.description('DS campaign ID.')),
                engineAccountId: v.pipe(v.string(), v.description('DS engine account ID.')),
                keywordId: v.pipe(v.string(), v.description('DS keyword ID.')),
              }),
            ),
            v.description(
              'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
            ),
          ),
        ),
        reportType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
            ),
          ),
        ),
        rowCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
            ),
          ),
        ),
        startRow: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
            ),
          ),
        ),
        statisticsCurrency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
            ),
          ),
        ),
        timeRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                changedAttributesSinceTimestamp: v.pipe(
                  v.string(),
                  v.description(
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
                  ),
                ),
                changedMetricsSinceTimestamp: v.pipe(
                  v.string(),
                  v.description(
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
                  ),
                ),
                endDate: v.pipe(v.string(), v.description('Inclusive date in YYYY-MM-DD format.')),
                startDate: v.pipe(
                  v.string(),
                  v.description('Inclusive date in YYYY-MM-DD format.'),
                ),
              }),
            ),
            v.description(
              'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
            ),
          ),
        ),
        verifySingleTimeZone: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
            ),
          ),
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
        columns: v.optional(
          v.pipe(
            v.array(ReportApiColumnSpecSchema),
            v.description(
              'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
            ),
          ),
        ),
        downloadFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  column: v.pipe(
                    ReportApiColumnSpecSchema,
                    v.description(
                      'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
                    ),
                  ),
                  operator: v.pipe(
                    v.string(),
                    v.description(
                      'Operator to use in the filter. See the filter reference for a list of available operators.',
                    ),
                  ),
                  values: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
            ),
          ),
        ),
        includeDeletedEntities: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
            ),
          ),
        ),
        includeRemovedEntities: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if removed entities should be included in the report. Defaults to `false`.',
            ),
          ),
        ),
        maxRowsPerFile: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
            ),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  column: v.pipe(
                    ReportApiColumnSpecSchema,
                    v.description(
                      'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
                    ),
                  ),
                  sortOrder: v.pipe(
                    v.string(),
                    v.description(
                      'The sort direction, which is either `ascending` or `descending`.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
            ),
          ),
        ),
        reportScope: v.optional(
          v.pipe(
            v.partial(
              v.object({
                adGroupId: v.pipe(v.string(), v.description('DS ad group ID.')),
                adId: v.pipe(v.string(), v.description('DS ad ID.')),
                advertiserId: v.pipe(v.string(), v.description('DS advertiser ID.')),
                agencyId: v.pipe(v.string(), v.description('DS agency ID.')),
                campaignId: v.pipe(v.string(), v.description('DS campaign ID.')),
                engineAccountId: v.pipe(v.string(), v.description('DS engine account ID.')),
                keywordId: v.pipe(v.string(), v.description('DS keyword ID.')),
              }),
            ),
            v.description(
              'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
            ),
          ),
        ),
        reportType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
            ),
          ),
        ),
        rowCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
            ),
          ),
        ),
        startRow: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
            ),
          ),
        ),
        statisticsCurrency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
            ),
          ),
        ),
        timeRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                changedAttributesSinceTimestamp: v.pipe(
                  v.string(),
                  v.description(
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
                  ),
                ),
                changedMetricsSinceTimestamp: v.pipe(
                  v.string(),
                  v.description(
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
                  ),
                ),
                endDate: v.pipe(v.string(), v.description('Inclusive date in YYYY-MM-DD format.')),
                startDate: v.pipe(
                  v.string(),
                  v.description('Inclusive date in YYYY-MM-DD format.'),
                ),
              }),
            ),
            v.description(
              'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
            ),
          ),
        ),
        verifySingleTimeZone: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
            ),
          ),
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
      v.object({
        reportId: v.string(),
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
      v.object({
        reportId: v.string(),
        reportFragment: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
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
    ),
}
