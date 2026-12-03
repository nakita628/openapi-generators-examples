import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(
            z.enum([
              'dailyPrintUsageByPrinter',
              'dailyPrintUsageByUser',
              'monthlyPrintUsageByPrinter',
              'monthlyPrintUsageByUser',
              'security',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'dailyPrintUsageByPrinter',
              'dailyPrintUsageByUser',
              'monthlyPrintUsageByPrinter',
              'monthlyPrintUsageByUser',
              'security',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphReportRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReports: t.procedure
    .input(MicrosoftGraphReportRootSchema)
    .output(MicrosoftGraphReportRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinter: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'printerId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsDailyPrintUsageByPrinter: t.procedure
    .input(MicrosoftGraphPrintUsageByPrinterSchema)
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinterCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      z.object({
        'printUsageByPrinter-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'printerId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(z.object({ 'printUsageByPrinter-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      z.object({
        'printUsageByPrinter-id': z.string(),
        body: MicrosoftGraphPrintUsageByPrinterSchema,
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUser: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsDailyPrintUsageByUser: t.procedure
    .input(MicrosoftGraphPrintUsageByUserSchema)
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUserCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      z.object({
        'printUsageByUser-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(z.object({ 'printUsageByUser-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      z.object({ 'printUsageByUser-id': z.string(), body: MicrosoftGraphPrintUsageByUserSchema }),
    )
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphDeviceConfigurationDeviceActivity: t.procedure
    .output(z.union([MicrosoftGraphReportSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphDeviceConfigurationUserActivity: t.procedure
    .output(z.union([MicrosoftGraphReportSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageAppsUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageVersionsUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetGroupArchivedPrintJobsGroupIdGroupIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        z.object({
          groupId: z.string(),
          startDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          endDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphArchivedPrintJobSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetM365AppPlatformUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageMailboxCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageQuotaStatusMailboxCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageStoragePeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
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
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActiveUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActiveUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityFileCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityGroupCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityStoragePeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ServicesUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityFileCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageFileCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageStoragePeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetPrinterArchivedPrintJobsPrinterIdPrinterIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        z.object({
          printerId: z.string(),
          startDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          endDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphArchivedPrintJobSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetSharePointActivityFileCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityPagesPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageFileCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsagePagesPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageSiteCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageStoragePeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageDistributionUserCountsPeriodPeriod:
    t.procedure.input(z.object({ period: z.string() })).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityMinuteCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityMinuteCountsPeriodPeriod:
    t.procedure.input(z.object({ period: z.string() })).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityMinuteCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageDistributionUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetUserArchivedPrintJobsUserIdUserIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        z.object({
          userId: z.string(),
          startDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          endDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphArchivedPrintJobSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetYammerActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageDistributionUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityDetailDateDate: t.procedure
    .input(
      z.object({
        date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityDetailPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityGroupCountsPeriodPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetails: t.procedure
    .output(z.union([MicrosoftGraphReportSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetailsSkipSkipTopTopFilterFilterSkipTokenSkipToken:
    t.procedure
      .input(
        z.object({
          skip: z.int32().min(-2147483648).max(2147483647).nullable(),
          top: z.int32().min(-2147483648).max(2147483647).nullable(),
          filter: z.string().nullable(),
          skipToken: z.string().nullable(),
        }),
      )
      .output(z.union([MicrosoftGraphReportSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailures: t.procedure
    .output(z.union([MicrosoftGraphReportSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailuresPeriodPeriod: t.procedure
    .input(z.object({ period: z.string().nullable() }))
    .output(z.union([MicrosoftGraphReportSchema, z.object({}).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinter: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'printerId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMonthlyPrintUsageByPrinter: t.procedure
    .input(MicrosoftGraphPrintUsageByPrinterSchema)
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinterCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      z.object({
        'printUsageByPrinter-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'printerId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(z.object({ 'printUsageByPrinter-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      z.object({
        'printUsageByPrinter-id': z.string(),
        body: MicrosoftGraphPrintUsageByPrinterSchema,
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUser: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMonthlyPrintUsageByUser: t.procedure
    .input(MicrosoftGraphPrintUsageByUserSchema)
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUserCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      z.object({
        'printUsageByUser-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedBlackAndWhiteJobCount',
              'completedColorJobCount',
              'incompleteJobCount',
              'usageDate',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(z.object({ 'printUsageByUser-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      z.object({ 'printUsageByUser-id': z.string(), body: MicrosoftGraphPrintUsageByUserSchema }),
    )
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurity: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityReportsRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsSecurity: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchReportsSecurity: t.procedure
    .input(MicrosoftGraphSecurityReportsRootSchema)
    .output(MicrosoftGraphSecurityReportsRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationRepeatOffenders: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([
                MicrosoftGraphAttackSimulationRepeatOffenderSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationSimulationUserCoverage: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([
                MicrosoftGraphAttackSimulationSimulationUserCoverageSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationTrainingUserCoverage: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([
                MicrosoftGraphAttackSimulationTrainingUserCoverageSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
