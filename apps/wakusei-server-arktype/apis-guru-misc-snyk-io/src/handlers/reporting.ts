import { os } from '@orpc/server'
import { type } from 'arktype'

export const postReportingCountsIssues = os
  .route({
    method: 'POST',
    path: '/reporting/counts/issues',
    tags: ['Reporting API'],
    summary: 'Get issue counts',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      'groupBy?': type("'severity' | 'fixable' | 'project,[severity|fixable]'"),
      'filters?': type({
        'fixable?': type('boolean').describe(
          'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        ),
        'ignored?': type('boolean').describe(
          'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        ),
        'isPatchable?': type('boolean').describe(
          'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        ),
        'isPinnable?': type('boolean').describe(
          'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        ),
        'isUpgradable?': type('boolean').describe(
          'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        ),
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'patched?': type('boolean').describe(
          'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        ),
        'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
          'The priority score ranging between 0-1000',
        ),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter issues by, max projects allowed is 1000',
        ),
        'severity?': type('unknown[]').describe(
          'The severity levels of issues to filter the results by',
        ),
        'types?': type('unknown[]').describe('The type of issues to filter the results by'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingCountsIssuesLatest = os
  .route({
    method: 'POST',
    path: '/reporting/counts/issues/latest',
    tags: ['Reporting API'],
    summary: 'Get latest issue counts',
  })
  .input(
    type({
      'groupBy?': type("'severity' | 'fixable' | 'project,[severity|fixable]'"),
      'filters?': type({
        'fixable?': type('boolean').describe(
          'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        ),
        'ignored?': type('boolean').describe(
          'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        ),
        'isPatchable?': type('boolean').describe(
          'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        ),
        'isPinnable?': type('boolean').describe(
          'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        ),
        'isUpgradable?': type('boolean').describe(
          'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        ),
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'patched?': type('boolean').describe(
          'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        ),
        'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
          'The priority score ranging between 0-1000',
        ),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter issues by, max projects allowed is 1000',
        ),
        'severity?': type('unknown[]').describe(
          'The severity levels of issues to filter the results by',
        ),
        'types?': type('unknown[]').describe('The type of issues to filter the results by'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingCountsProjects = os
  .route({
    method: 'POST',
    path: '/reporting/counts/projects',
    tags: ['Reporting API'],
    summary: 'Get project counts',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      'filters?': type({
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter the results by, max projects allowed is 1000',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingCountsProjectsLatest = os
  .route({
    method: 'POST',
    path: '/reporting/counts/projects/latest',
    tags: ['Reporting API'],
    summary: 'Get latest project counts',
  })
  .input(
    type({
      'filters?': type({
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter the results by, max projects allowed is 1000',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingCountsTests = os
  .route({
    method: 'POST',
    path: '/reporting/counts/tests',
    tags: ['Reporting API'],
    summary: 'Get test counts',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      'groupBy?': type("'isPrivate' | 'issuesPrevented'"),
      'filters?': type({
        'isPrivate?': type('boolean').describe(
          'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
        ),
        'issuesPrevented?': type('boolean').describe(
          'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
        ),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter issues by, max projects allowed is 1000',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingIssues = os
  .route({
    method: 'POST',
    path: '/reporting/issues/',
    tags: ['Reporting API'],
    summary: 'Get list of issues',
  })
  .input(
    type({
      from: type('string'),
      to: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sortBy?': type(
        "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
      ),
      'order?': type('string'),
      'groupBy?': type("'issue'"),
      'filters?': type({
        'exploitMaturity?': type('unknown[]').describe(
          'The exploit maturity levels of issues to filter the results by',
        ),
        'fixable?': type('boolean').describe(
          'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        ),
        'identifier?': type('string').describe(
          'Search term to filter issue name by, or an exact CVE or CWE',
        ),
        'ignored?': type('boolean').describe(
          'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        ),
        'isFixed?': type('boolean').describe(
          'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
        ),
        'isPatchable?': type('boolean').describe(
          'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        ),
        'isPinnable?': type('boolean').describe(
          'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        ),
        'isUpgradable?': type('boolean').describe(
          'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        ),
        'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'patched?': type('boolean').describe(
          'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        ),
        'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
          'The priority score ranging between 0-1000',
        ),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter issues by, max projects allowed is 1000',
        ),
        'severity?': type('unknown[]').describe(
          'The severity levels of issues to filter the results by',
        ),
        'types?': type('unknown[]').describe('The type of issues to filter the results by'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingIssuesLatest = os
  .route({
    method: 'POST',
    path: '/reporting/issues/latest',
    tags: ['Reporting API'],
    summary: 'Get list of latest issues',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sortBy?': type(
        "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
      ),
      'order?': type('string'),
      'groupBy?': type("'issue'"),
      'filters?': type({
        'exploitMaturity?': type('unknown[]').describe(
          'The exploit maturity levels of issues to filter the results by',
        ),
        'fixable?': type('boolean').describe(
          'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        ),
        'identifier?': type('string').describe(
          'Search term to filter issue name by, or an exact CVE or CWE',
        ),
        'ignored?': type('boolean').describe(
          'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        ),
        'isFixed?': type('boolean').describe(
          'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
        ),
        'isPatchable?': type('boolean').describe(
          'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        ),
        'isPinnable?': type('boolean').describe(
          'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        ),
        'isUpgradable?': type('boolean').describe(
          'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        ),
        'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        orgs: type('unknown').describe('The list of org IDs to filter the results by'),
        'patched?': type('boolean').describe(
          'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        ),
        'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
          'The priority score ranging between 0-1000',
        ),
        'projects?': type('unknown').describe(
          'The list of project IDs to filter issues by, max projects allowed is 1000',
        ),
        'severity?': type('unknown[]').describe(
          'The severity levels of issues to filter the results by',
        ),
        'types?': type('unknown[]').describe('The type of issues to filter the results by'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
