import { os } from '@orpc/server'
import {
  FilterContentsSchema,
  FilterDatesSchema,
  LanguagePairsReportSchema,
  ProjectListSchema,
  QaFilterSchema,
  QaWarningsSchema,
  ReportFilterSchema,
  UsersReportSchema,
} from '../components'

export const postReportsFilter = os
  .route({
    method: 'POST',
    path: '/reports/filter',
    tags: ['Report'],
    summary: 'Returns available options for selected timeframe.',
    successDescription: 'Filter contents',
  })
  .input(FilterDatesSchema)
  .output(FilterContentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsLanguagePairs = os
  .route({
    method: 'POST',
    path: '/reports/language-pairs',
    tags: ['Report'],
    summary: 'Language pairs report',
    description:
      'View translation reports for each language pair with translations under your account. You can view company-wide language pairs if you have the user permission.',
    successDescription: 'Language pairs stats for client and vendors',
  })
  .input(ReportFilterSchema)
  .output(LanguagePairsReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsProjects = os
  .route({
    method: 'POST',
    path: '/reports/projects',
    tags: ['Report'],
    summary: 'Projects report',
    description:
      'View projects under your account, with advanced filtering. You can view company-wide projects if you have the user permission.',
    successDescription: 'User stats for client and vendors',
  })
  .input(ReportFilterSchema)
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsQa = os
  .route({
    method: 'POST',
    path: '/reports/qa',
    tags: ['Report'],
    summary: 'Generate a QA report for given filter',
    description: 'Generate a QA report for given filter',
    successDescription: 'List of QA entries',
  })
  .input(QaFilterSchema)
  .output(QaWarningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsUsers = os
  .route({
    method: 'POST',
    path: '/reports/users',
    tags: ['Report'],
    summary: 'Company users report',
    description:
      'View translation reports for each user under your company account. You need the permission to view users in your company.',
    successDescription: 'User stats for client and vendors',
  })
  .input(ReportFilterSchema)
  .output(UsersReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
