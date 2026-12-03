import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphArchivedPrintJobSchema,
  MicrosoftGraphAttackSimulationRepeatOffenderSchema,
  MicrosoftGraphAttackSimulationSimulationUserCoverageSchema,
  MicrosoftGraphAttackSimulationTrainingUserCoverageSchema,
  MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema,
  MicrosoftGraphPrintUsageByPrinterSchema,
  MicrosoftGraphPrintUsageByUserCollectionResponseSchema,
  MicrosoftGraphPrintUsageByUserSchema,
  MicrosoftGraphReportRootSchema,
  MicrosoftGraphReportSchema,
  MicrosoftGraphSecurityReportsRootSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'dailyPrintUsageByPrinter',
                'dailyPrintUsageByUser',
                'monthlyPrintUsageByPrinter',
                'monthlyPrintUsageByUser',
                'security',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'dailyPrintUsageByPrinter',
                'dailyPrintUsageByUser',
                'monthlyPrintUsageByPrinter',
                'monthlyPrintUsageByUser',
                'security',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphReportRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReports: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphReportRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphReportRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'completedBlackAndWhiteJobCount',
                'completedBlackAndWhiteJobCount desc',
                'completedColorJobCount',
                'completedColorJobCount desc',
                'incompleteJobCount',
                'incompleteJobCount desc',
                'usageDate',
                'usageDate desc',
                'printerId',
                'printerId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'printerId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsDailyPrintUsageByPrinter: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinterCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByPrinter-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'printerId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printUsageByPrinter-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByPrinter-id': Schema.String,
          body: MicrosoftGraphPrintUsageByPrinterSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'completedBlackAndWhiteJobCount',
                'completedBlackAndWhiteJobCount desc',
                'completedColorJobCount',
                'completedColorJobCount desc',
                'incompleteJobCount',
                'incompleteJobCount desc',
                'usageDate',
                'usageDate desc',
                'userPrincipalName',
                'userPrincipalName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsDailyPrintUsageByUser: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByUser-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printUsageByUser-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByUser-id': Schema.String,
          body: MicrosoftGraphPrintUsageByUserSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphDeviceConfigurationDeviceActivity: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphReportSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphDeviceConfigurationUserActivity: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphReportSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageAppsUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageVersionsUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetGroupArchivedPrintJobsGroupIdGroupIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            groupId: Schema.String,
            startDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            endDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphArchivedPrintJobSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetM365AppPlatformUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageMailboxCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageQuotaStatusMailboxCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageStoragePeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActivationCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMicrosoftGraphGetOffice365ActivationsUserCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMicrosoftGraphGetOffice365ActivationsUserDetail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMicrosoftGraphGetOffice365ActiveUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActiveUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActiveUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityFileCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityGroupCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityStoragePeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ServicesUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityFileCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageFileCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageStoragePeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetPrinterArchivedPrintJobsPrinterIdPrinterIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            printerId: Schema.String,
            startDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            endDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphArchivedPrintJobSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetSharePointActivityFileCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityPagesPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageFileCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsagePagesPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageSiteCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageStoragePeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageDistributionUserCountsPeriodPeriod:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityMinuteCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityMinuteCountsPeriodPeriod:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityMinuteCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageDistributionUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetUserArchivedPrintJobsUserIdUserIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userId: Schema.String,
            startDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            endDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphArchivedPrintJobSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetYammerActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageDistributionUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityDetailDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityDetailPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityGroupCountsPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetails: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphReportSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetailsSkipSkipTopTopFilterFilterSkipTokenSkipToken:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            skip: Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
            top: Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
            filter: Schema.NullOr(Schema.String),
            skipToken: Schema.NullOr(Schema.String),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphReportSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailures: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphReportSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailuresPeriodPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.NullOr(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphReportSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'completedBlackAndWhiteJobCount',
                'completedBlackAndWhiteJobCount desc',
                'completedColorJobCount',
                'completedColorJobCount desc',
                'incompleteJobCount',
                'incompleteJobCount desc',
                'usageDate',
                'usageDate desc',
                'printerId',
                'printerId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'printerId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMonthlyPrintUsageByPrinter: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinterCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByPrinter-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'printerId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printUsageByPrinter-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByPrinter-id': Schema.String,
          body: MicrosoftGraphPrintUsageByPrinterSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByPrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'completedBlackAndWhiteJobCount',
                'completedBlackAndWhiteJobCount desc',
                'completedColorJobCount',
                'completedColorJobCount desc',
                'incompleteJobCount',
                'incompleteJobCount desc',
                'usageDate',
                'usageDate desc',
                'userPrincipalName',
                'userPrincipalName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMonthlyPrintUsageByUser: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByUser-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'completedBlackAndWhiteJobCount',
                'completedColorJobCount',
                'incompleteJobCount',
                'usageDate',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printUsageByUser-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printUsageByUser-id': Schema.String,
          body: MicrosoftGraphPrintUsageByUserSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintUsageByUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityReportsRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsSecurity: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchReportsSecurity: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecurityReportsRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityReportsRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationRepeatOffenders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphAttackSimulationRepeatOffenderSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationSimulationUserCoverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphAttackSimulationSimulationUserCoverageSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationTrainingUserCoverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphAttackSimulationTrainingUserCoverageSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
