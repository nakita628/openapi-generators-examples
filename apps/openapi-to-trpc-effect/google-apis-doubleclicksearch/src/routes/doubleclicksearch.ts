import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AvailabilitySchema,
  ConversionListSchema,
  ConversionSchema,
  IdMappingFileSchema,
  ReportApiColumnSpecSchema,
  ReportSchema,
  SavedColumnListSchema,
  UpdateAvailabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const doubleclicksearchRouter = t.router({
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion:
    t.procedure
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
            agencyId: Schema.String,
            advertiserId: Schema.String,
            engineAccountId: Schema.String,
            endDate: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(20091101),
              Schema.isLessThanOrEqualTo(99991231),
            ),
            rowCount: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
            startDate: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(20091101),
              Schema.isLessThanOrEqualTo(99991231),
            ),
            startRow: Schema.Number.check(Schema.isInt()),
            adGroupId: Schema.optionalKey(Schema.String),
            adId: Schema.optionalKey(Schema.String),
            campaignId: Schema.optionalKey(Schema.String),
            criterionId: Schema.optionalKey(Schema.String),
            customerId: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ConversionListSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping: t.procedure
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
          agencyId: Schema.String,
          advertiserId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdMappingFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns: t.procedure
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
          agencyId: Schema.String,
          advertiserId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SavedColumnListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDoubleclicksearchV2Conversion: t.procedure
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
          conversion: Schema.optionalKey(
            Schema.Array(ConversionSchema).annotate({
              description: 'The conversions being requested.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2Conversion: t.procedure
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
          conversion: Schema.optionalKey(
            Schema.Array(ConversionSchema).annotate({
              description: 'The conversions being requested.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2ConversionUpdateAvailability: t.procedure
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
          availabilities: Schema.optionalKey(
            Schema.Array(AvailabilitySchema).annotate({
              description: 'The availabilities being requested.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAvailabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2CustomerCustomerIdConversion: t.procedure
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
          customerId: Schema.String,
          endDate: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(20091101),
            Schema.isLessThanOrEqualTo(99991231),
          ),
          rowCount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
          startDate: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(20091101),
            Schema.isLessThanOrEqualTo(99991231),
          ),
          startRow: Schema.Number.check(Schema.isInt()),
          adGroupId: Schema.optionalKey(Schema.String),
          adId: Schema.optionalKey(Schema.String),
          advertiserId: Schema.optionalKey(Schema.String),
          agencyId: Schema.optionalKey(Schema.String),
          campaignId: Schema.optionalKey(Schema.String),
          criterionId: Schema.optionalKey(Schema.String),
          engineAccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2Reports: t.procedure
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
          columns: Schema.optionalKey(
            Schema.Array(ReportApiColumnSpecSchema).annotate({
              description:
                'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
            }),
          ),
          downloadFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                column: Schema.optionalKey(
                  ReportApiColumnSpecSchema.annotate({
                    description:
                      'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
                  }),
                ),
                operator: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Operator to use in the filter. See the filter reference for a list of available operators.',
                  }),
                ),
                values: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description:
                      'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
            }),
          ),
          includeDeletedEntities: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
            }),
          ),
          includeRemovedEntities: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if removed entities should be included in the report. Defaults to `false`.',
            }),
          ),
          maxRowsPerFile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                column: Schema.optionalKey(
                  ReportApiColumnSpecSchema.annotate({
                    description:
                      'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
                  }),
                ),
                sortOrder: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The sort direction, which is either `ascending` or `descending`.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
            }),
          ),
          reportScope: Schema.optionalKey(
            Schema.Struct({
              adGroupId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS ad group ID.' }),
              ),
              adId: Schema.optionalKey(Schema.String.annotate({ description: 'DS ad ID.' })),
              advertiserId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS advertiser ID.' }),
              ),
              agencyId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS agency ID.' }),
              ),
              campaignId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS campaign ID.' }),
              ),
              engineAccountId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS engine account ID.' }),
              ),
              keywordId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS keyword ID.' }),
              ),
            }).annotate({
              description:
                'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
            }),
          ),
          reportType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
            }),
          ),
          rowCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
            }),
          ),
          startRow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
            }),
          ),
          statisticsCurrency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
            }),
          ),
          timeRange: Schema.optionalKey(
            Schema.Struct({
              changedAttributesSinceTimestamp: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
                }),
              ),
              changedMetricsSinceTimestamp: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
                }),
              ),
              endDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'Inclusive date in YYYY-MM-DD format.' }),
              ),
              startDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'Inclusive date in YYYY-MM-DD format.' }),
              ),
            }).annotate({
              description:
                'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
            }),
          ),
          verifySingleTimeZone: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2ReportsGenerate: t.procedure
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
          columns: Schema.optionalKey(
            Schema.Array(ReportApiColumnSpecSchema).annotate({
              description:
                'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
            }),
          ),
          downloadFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                column: Schema.optionalKey(
                  ReportApiColumnSpecSchema.annotate({
                    description:
                      'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
                  }),
                ),
                operator: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Operator to use in the filter. See the filter reference for a list of available operators.',
                  }),
                ),
                values: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description:
                      'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
            }),
          ),
          includeDeletedEntities: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
            }),
          ),
          includeRemovedEntities: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if removed entities should be included in the report. Defaults to `false`.',
            }),
          ),
          maxRowsPerFile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                column: Schema.optionalKey(
                  ReportApiColumnSpecSchema.annotate({
                    description:
                      'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
                  }),
                ),
                sortOrder: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The sort direction, which is either `ascending` or `descending`.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
            }),
          ),
          reportScope: Schema.optionalKey(
            Schema.Struct({
              adGroupId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS ad group ID.' }),
              ),
              adId: Schema.optionalKey(Schema.String.annotate({ description: 'DS ad ID.' })),
              advertiserId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS advertiser ID.' }),
              ),
              agencyId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS agency ID.' }),
              ),
              campaignId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS campaign ID.' }),
              ),
              engineAccountId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS engine account ID.' }),
              ),
              keywordId: Schema.optionalKey(
                Schema.String.annotate({ description: 'DS keyword ID.' }),
              ),
            }).annotate({
              description:
                'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
            }),
          ),
          reportType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
            }),
          ),
          rowCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
            }),
          ),
          startRow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
            }),
          ),
          statisticsCurrency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
            }),
          ),
          timeRange: Schema.optionalKey(
            Schema.Struct({
              changedAttributesSinceTimestamp: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
                }),
              ),
              changedMetricsSinceTimestamp: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
                }),
              ),
              endDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'Inclusive date in YYYY-MM-DD format.' }),
              ),
              startDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'Inclusive date in YYYY-MM-DD format.' }),
              ),
            }).annotate({
              description:
                'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
            }),
          ),
          verifySingleTimeZone: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2ReportsReportId: t.procedure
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
          reportId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2ReportsReportIdFilesReportFragment: t.procedure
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
          reportId: Schema.String,
          reportFragment: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
