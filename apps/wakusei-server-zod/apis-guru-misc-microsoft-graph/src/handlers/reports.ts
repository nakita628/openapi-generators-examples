import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphPrintUsageByPrinterSchema,
  MicrosoftGraphPrintUsageByUserSchema,
  MicrosoftGraphReportRootSchema,
  MicrosoftGraphSecurityReportsRootSchema,
} from '../components'

export const getReports = os
  .route({ method: 'GET', path: '/reports', tags: ['reports.reportRoot'], summary: 'Get reports' })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'dailyPrintUsageByPrinter',
                  'dailyPrintUsageByUser',
                  'monthlyPrintUsageByPrinter',
                  'monthlyPrintUsageByUser',
                  'security',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReports = os
  .route({
    method: 'PATCH',
    path: '/reports',
    tags: ['reports.reportRoot'],
    summary: 'Update reports',
  })
  .input(MicrosoftGraphReportRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsDailyPrintUsageByPrinter = os
  .route({
    method: 'GET',
    path: '/reports/dailyPrintUsageByPrinter',
    tags: ['reports.printUsageByPrinter'],
    summary: 'List dailyPrintUsageByPrinter',
    description: 'Retrieve a list of daily print usage summaries, grouped by printer.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsDailyPrintUsageByPrinter = os
  .route({
    method: 'POST',
    path: '/reports/dailyPrintUsageByPrinter',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Create new navigation property to dailyPrintUsageByPrinter for reports',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintUsageByPrinterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsDailyPrintUsageByPrinterCount = os
  .route({
    method: 'GET',
    path: '/reports/dailyPrintUsageByPrinter/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsDailyPrintUsageByPrinterPrintUsageByPrinterId = os
  .route({
    method: 'GET',
    path: '/reports/dailyPrintUsageByPrinter/{printUsageByPrinter-id}',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Get dailyPrintUsageByPrinter from reports',
  })
  .input(
    z.object({
      'printUsageByPrinter-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsDailyPrintUsageByPrinterPrintUsageByPrinterId = os
  .route({
    method: 'DELETE',
    path: '/reports/dailyPrintUsageByPrinter/{printUsageByPrinter-id}',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Delete navigation property dailyPrintUsageByPrinter for reports',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'printUsageByPrinter-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportsDailyPrintUsageByPrinterPrintUsageByPrinterId = os
  .route({
    method: 'PATCH',
    path: '/reports/dailyPrintUsageByPrinter/{printUsageByPrinter-id}',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Update the navigation property dailyPrintUsageByPrinter in reports',
  })
  .input(z.object({ 'printUsageByPrinter-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsDailyPrintUsageByUser = os
  .route({
    method: 'GET',
    path: '/reports/dailyPrintUsageByUser',
    tags: ['reports.printUsageByUser'],
    summary: 'List dailyPrintUsageByUser',
    description: 'Retrieve a list of daily print usage summaries, grouped by user.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsDailyPrintUsageByUser = os
  .route({
    method: 'POST',
    path: '/reports/dailyPrintUsageByUser',
    tags: ['reports.printUsageByUser'],
    summary: 'Create new navigation property to dailyPrintUsageByUser for reports',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintUsageByUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsDailyPrintUsageByUserCount = os
  .route({
    method: 'GET',
    path: '/reports/dailyPrintUsageByUser/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsDailyPrintUsageByUserPrintUsageByUserId = os
  .route({
    method: 'GET',
    path: '/reports/dailyPrintUsageByUser/{printUsageByUser-id}',
    tags: ['reports.printUsageByUser'],
    summary: 'Get dailyPrintUsageByUser from reports',
  })
  .input(
    z.object({
      'printUsageByUser-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsDailyPrintUsageByUserPrintUsageByUserId = os
  .route({
    method: 'DELETE',
    path: '/reports/dailyPrintUsageByUser/{printUsageByUser-id}',
    tags: ['reports.printUsageByUser'],
    summary: 'Delete navigation property dailyPrintUsageByUser for reports',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'printUsageByUser-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportsDailyPrintUsageByUserPrintUsageByUserId = os
  .route({
    method: 'PATCH',
    path: '/reports/dailyPrintUsageByUser/{printUsageByUser-id}',
    tags: ['reports.printUsageByUser'],
    summary: 'Update the navigation property dailyPrintUsageByUser in reports',
  })
  .input(z.object({ 'printUsageByUser-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphDeviceConfigurationDeviceActivity = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.deviceConfigurationDeviceActivity()',
    tags: ['reports.Functions'],
    summary: 'Invoke function deviceConfigurationDeviceActivity',
    description: 'Metadata for the device configuration device activity report',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphDeviceConfigurationUserActivity = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.deviceConfigurationUserActivity()',
    tags: ['reports.Functions'],
    summary: 'Invoke function deviceConfigurationUserActivity',
    description: 'Metadata for the device configuration user activity report',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailActivityUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getEmailActivityUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailActivityUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailActivityUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailActivityUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailActivityUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailAppUsageAppsUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailAppUsageAppsUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailAppUsageAppsUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailAppUsageUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailAppUsageUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailAppUsageUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailAppUsageUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getEmailAppUsageUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailAppUsageUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailAppUsageUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailAppUsageUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailAppUsageUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetEmailAppUsageVersionsUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getEmailAppUsageVersionsUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getEmailAppUsageVersionsUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetGroupArchivedPrintJobsGroupIdGroupIdStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getGroupArchivedPrintJobs(groupId='{groupId}',startDateTime={startDateTime},endDateTime={endDateTime})",
      tags: ['reports.Functions'],
      summary: 'Invoke function getGroupArchivedPrintJobs',
    })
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
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetM365AppPlatformUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getM365AppPlatformUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getM365AppPlatformUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetM365AppUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getM365AppUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getM365AppUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetM365AppUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getM365AppUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getM365AppUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetM365AppUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getM365AppUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getM365AppUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetMailboxUsageDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getMailboxUsageDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getMailboxUsageDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetMailboxUsageMailboxCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getMailboxUsageMailboxCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getMailboxUsageMailboxCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetMailboxUsageQuotaStatusMailboxCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getMailboxUsageQuotaStatusMailboxCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getMailboxUsageQuotaStatusMailboxCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetMailboxUsageStoragePeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getMailboxUsageStorage(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getMailboxUsageStorage',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ActivationCounts = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOffice365ActivationCounts()',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ActivationCounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ActivationsUserCounts = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOffice365ActivationsUserCounts()',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ActivationsUserCounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ActivationsUserDetail = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOffice365ActivationsUserDetail()',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ActivationsUserDetail',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ActiveUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365ActiveUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ActiveUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ActiveUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOffice365ActiveUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ActiveUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ActiveUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365ActiveUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ActiveUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365GroupsActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365GroupsActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365GroupsActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365GroupsActivityDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOffice365GroupsActivityDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365GroupsActivityDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365GroupsActivityDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365GroupsActivityDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365GroupsActivityDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365GroupsActivityFileCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365GroupsActivityFileCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365GroupsActivityFileCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365GroupsActivityGroupCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365GroupsActivityGroupCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365GroupsActivityGroupCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365GroupsActivityStoragePeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365GroupsActivityStorage(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365GroupsActivityStorage',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOffice365ServicesUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOffice365ServicesUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOffice365ServicesUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveActivityFileCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveActivityFileCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveActivityFileCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveActivityUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOneDriveActivityUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveActivityUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveActivityUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveActivityUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveActivityUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveUsageAccountCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveUsageAccountCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveUsageAccountCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveUsageAccountDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getOneDriveUsageAccountDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveUsageAccountDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveUsageAccountDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveUsageAccountDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveUsageAccountDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveUsageFileCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveUsageFileCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveUsageFileCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetOneDriveUsageStoragePeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getOneDriveUsageStorage(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getOneDriveUsageStorage',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetPrinterArchivedPrintJobsPrinterIdPrinterIdStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getPrinterArchivedPrintJobs(printerId='{printerId}',startDateTime={startDateTime},endDateTime={endDateTime})",
      tags: ['reports.Functions'],
      summary: 'Invoke function getPrinterArchivedPrintJobs',
    })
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
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointActivityFileCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointActivityFileCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointActivityFileCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointActivityPagesPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointActivityPages(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointActivityPages',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointActivityUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getSharePointActivityUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointActivityUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointActivityUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointActivityUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointActivityUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointSiteUsageDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getSharePointSiteUsageDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointSiteUsageDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointSiteUsageDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointSiteUsageDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointSiteUsageDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointSiteUsageFileCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointSiteUsageFileCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointSiteUsageFileCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointSiteUsagePagesPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointSiteUsagePages(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointSiteUsagePages',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointSiteUsageSiteCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointSiteUsageSiteCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointSiteUsageSiteCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSharePointSiteUsageStoragePeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSharePointSiteUsageStorage(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSharePointSiteUsageStorage',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getSkypeForBusinessActivityUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessActivityUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessActivityUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessActivityUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageDistributionUserCountsPeriodPeriod =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getSkypeForBusinessDeviceUsageDistributionUserCounts(period='{period}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function getSkypeForBusinessDeviceUsageDistributionUserCounts',
    })
    .input(z.object({ period: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessDeviceUsageUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessDeviceUsageUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getSkypeForBusinessDeviceUsageUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessDeviceUsageUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessDeviceUsageUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessDeviceUsageUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessOrganizerActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessOrganizerActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityMinuteCountsPeriodPeriod =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getSkypeForBusinessOrganizerActivityMinuteCounts(period='{period}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function getSkypeForBusinessOrganizerActivityMinuteCounts',
    })
    .input(z.object({ period: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessOrganizerActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessOrganizerActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessParticipantActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessParticipantActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityMinuteCountsPeriodPeriod =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getSkypeForBusinessParticipantActivityMinuteCounts(period='{period}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function getSkypeForBusinessParticipantActivityMinuteCounts',
    })
    .input(z.object({ period: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityUserCountsPeriodPeriod =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getSkypeForBusinessParticipantActivityUserCounts(period='{period}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function getSkypeForBusinessParticipantActivityUserCounts',
    })
    .input(z.object({ period: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getSkypeForBusinessPeerToPeerActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getSkypeForBusinessPeerToPeerActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityMinuteCountsPeriodPeriod =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getSkypeForBusinessPeerToPeerActivityMinuteCounts(period='{period}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function getSkypeForBusinessPeerToPeerActivityMinuteCounts',
    })
    .input(z.object({ period: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityUserCountsPeriodPeriod =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getSkypeForBusinessPeerToPeerActivityUserCounts(period='{period}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function getSkypeForBusinessPeerToPeerActivityUserCounts',
    })
    .input(z.object({ period: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsDeviceUsageDistributionUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getTeamsDeviceUsageDistributionUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsDeviceUsageDistributionUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsDeviceUsageUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getTeamsDeviceUsageUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsDeviceUsageUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getTeamsDeviceUsageUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsDeviceUsageUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getTeamsDeviceUsageUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsDeviceUsageUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsUserActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getTeamsUserActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsUserActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsUserActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getTeamsUserActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsUserActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsUserActivityUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getTeamsUserActivityUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsUserActivityUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetTeamsUserActivityUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getTeamsUserActivityUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getTeamsUserActivityUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetUserArchivedPrintJobsUserIdUserIdStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.getUserArchivedPrintJobs(userId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})",
      tags: ['reports.Functions'],
      summary: 'Invoke function getUserArchivedPrintJobs',
    })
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
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerActivityUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerActivityUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerActivityUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerActivityUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getYammerActivityUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerActivityUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerActivityUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerActivityUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerActivityUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerDeviceUsageDistributionUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerDeviceUsageDistributionUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerDeviceUsageDistributionUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerDeviceUsageUserCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerDeviceUsageUserCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerDeviceUsageUserCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getYammerDeviceUsageUserDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerDeviceUsageUserDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerDeviceUsageUserDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerDeviceUsageUserDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerGroupsActivityCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerGroupsActivityCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerGroupsActivityCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerGroupsActivityDetailDateDate = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.getYammerGroupsActivityDetail(date={date})',
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerGroupsActivityDetail',
  })
  .input(
    z.object({ date: z.iso.date().regex(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerGroupsActivityDetailPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerGroupsActivityDetail(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerGroupsActivityDetail',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphGetYammerGroupsActivityGroupCountsPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.getYammerGroupsActivityGroupCounts(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function getYammerGroupsActivityGroupCounts',
  })
  .input(z.object({ period: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetails = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.managedDeviceEnrollmentFailureDetails()',
    tags: ['reports.Functions'],
    summary: 'Invoke function managedDeviceEnrollmentFailureDetails',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetailsSkipSkipTopTopFilterFilterSkipTokenSkipToken =
  os
    .route({
      method: 'GET',
      path: "/reports/microsoft.graph.managedDeviceEnrollmentFailureDetails(skip={skip},top={top},filter='{filter}',skipToken='{skipToken}')",
      tags: ['reports.Functions'],
      summary: 'Invoke function managedDeviceEnrollmentFailureDetails',
    })
    .input(
      z.object({
        skip: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32().min(-2147483648).max(2147483647),
            )
            .nullable(),
        ),
        top: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32().min(-2147483648).max(2147483647),
            )
            .nullable(),
        ),
        filter: z.string().nullable(),
        skipToken: z.string().nullable(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailures = os
  .route({
    method: 'GET',
    path: '/reports/microsoft.graph.managedDeviceEnrollmentTopFailures()',
    tags: ['reports.Functions'],
    summary: 'Invoke function managedDeviceEnrollmentTopFailures',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailuresPeriodPeriod = os
  .route({
    method: 'GET',
    path: "/reports/microsoft.graph.managedDeviceEnrollmentTopFailures(period='{period}')",
    tags: ['reports.Functions'],
    summary: 'Invoke function managedDeviceEnrollmentTopFailures',
  })
  .input(z.object({ period: z.string().nullable() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMonthlyPrintUsageByPrinter = os
  .route({
    method: 'GET',
    path: '/reports/monthlyPrintUsageByPrinter',
    tags: ['reports.printUsageByPrinter'],
    summary: 'List monthlyPrintUsageByPrinter',
    description: 'Retrieve a list of monthly print usage summaries, grouped by printer.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsMonthlyPrintUsageByPrinter = os
  .route({
    method: 'POST',
    path: '/reports/monthlyPrintUsageByPrinter',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Create new navigation property to monthlyPrintUsageByPrinter for reports',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintUsageByPrinterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMonthlyPrintUsageByPrinterCount = os
  .route({
    method: 'GET',
    path: '/reports/monthlyPrintUsageByPrinter/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId = os
  .route({
    method: 'GET',
    path: '/reports/monthlyPrintUsageByPrinter/{printUsageByPrinter-id}',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Get monthlyPrintUsageByPrinter from reports',
  })
  .input(
    z.object({
      'printUsageByPrinter-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId = os
  .route({
    method: 'DELETE',
    path: '/reports/monthlyPrintUsageByPrinter/{printUsageByPrinter-id}',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Delete navigation property monthlyPrintUsageByPrinter for reports',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'printUsageByPrinter-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId = os
  .route({
    method: 'PATCH',
    path: '/reports/monthlyPrintUsageByPrinter/{printUsageByPrinter-id}',
    tags: ['reports.printUsageByPrinter'],
    summary: 'Update the navigation property monthlyPrintUsageByPrinter in reports',
  })
  .input(z.object({ 'printUsageByPrinter-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMonthlyPrintUsageByUser = os
  .route({
    method: 'GET',
    path: '/reports/monthlyPrintUsageByUser',
    tags: ['reports.printUsageByUser'],
    summary: 'List monthlyPrintUsageByUser',
    description: 'Retrieve a list of monthly print usage summaries, grouped by user.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsMonthlyPrintUsageByUser = os
  .route({
    method: 'POST',
    path: '/reports/monthlyPrintUsageByUser',
    tags: ['reports.printUsageByUser'],
    summary: 'Create new navigation property to monthlyPrintUsageByUser for reports',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintUsageByUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMonthlyPrintUsageByUserCount = os
  .route({
    method: 'GET',
    path: '/reports/monthlyPrintUsageByUser/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMonthlyPrintUsageByUserPrintUsageByUserId = os
  .route({
    method: 'GET',
    path: '/reports/monthlyPrintUsageByUser/{printUsageByUser-id}',
    tags: ['reports.printUsageByUser'],
    summary: 'Get monthlyPrintUsageByUser from reports',
  })
  .input(
    z.object({
      'printUsageByUser-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsMonthlyPrintUsageByUserPrintUsageByUserId = os
  .route({
    method: 'DELETE',
    path: '/reports/monthlyPrintUsageByUser/{printUsageByUser-id}',
    tags: ['reports.printUsageByUser'],
    summary: 'Delete navigation property monthlyPrintUsageByUser for reports',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'printUsageByUser-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportsMonthlyPrintUsageByUserPrintUsageByUserId = os
  .route({
    method: 'PATCH',
    path: '/reports/monthlyPrintUsageByUser/{printUsageByUser-id}',
    tags: ['reports.printUsageByUser'],
    summary: 'Update the navigation property monthlyPrintUsageByUser in reports',
  })
  .input(z.object({ 'printUsageByUser-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsSecurity = os
  .route({
    method: 'GET',
    path: '/reports/security',
    tags: ['reports.securityReportsRoot'],
    summary: 'Get security from reports',
  })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsSecurity = os
  .route({
    method: 'DELETE',
    path: '/reports/security',
    tags: ['reports.securityReportsRoot'],
    summary: 'Delete navigation property security for reports',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportsSecurity = os
  .route({
    method: 'PATCH',
    path: '/reports/security',
    tags: ['reports.securityReportsRoot'],
    summary: 'Update the navigation property security in reports',
  })
  .input(MicrosoftGraphSecurityReportsRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsSecurityMicrosoftGraphGetAttackSimulationRepeatOffenders = os
  .route({
    method: 'GET',
    path: '/reports/security/microsoft.graph.getAttackSimulationRepeatOffenders()',
    tags: ['reports.Functions'],
    summary: 'Invoke function getAttackSimulationRepeatOffenders',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsSecurityMicrosoftGraphGetAttackSimulationSimulationUserCoverage = os
  .route({
    method: 'GET',
    path: '/reports/security/microsoft.graph.getAttackSimulationSimulationUserCoverage()',
    tags: ['reports.Functions'],
    summary: 'Invoke function getAttackSimulationSimulationUserCoverage',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsSecurityMicrosoftGraphGetAttackSimulationTrainingUserCoverage = os
  .route({
    method: 'GET',
    path: '/reports/security/microsoft.graph.getAttackSimulationTrainingUserCoverage()',
    tags: ['reports.Functions'],
    summary: 'Invoke function getAttackSimulationTrainingUserCoverage',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
