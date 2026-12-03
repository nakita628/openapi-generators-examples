import { os } from '@orpc/server'
import * as v from 'valibot'

export const postReportingCountsIssues = os
  .route({
    method: 'POST',
    path: '/reporting/counts/issues',
    tags: ['Reporting API'],
    summary: 'Get issue counts',
  })
  .input(
    v.object({
      from: v.string(),
      to: v.string(),
      groupBy: v.optional(v.picklist(['severity', 'fixable', 'project,[severity|fixable]'])),
      filters: v.optional(
        v.object({
          fixable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              ),
            ),
          ),
          ignored: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              ),
            ),
          ),
          isPatchable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              ),
            ),
          ),
          isPinnable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              ),
            ),
          ),
          isUpgradable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              ),
            ),
          ),
          languages: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The type of languages to filter the results by'),
            ),
          ),
          orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
          patched: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              ),
            ),
          ),
          priorityScore: v.optional(
            v.pipe(
              v.partial(v.object({ max: v.number(), min: v.number() })),
              v.description('The priority score ranging between 0-1000'),
            ),
          ),
          projects: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'The list of project IDs to filter issues by, max projects allowed is 1000',
              ),
            ),
          ),
          severity: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The severity levels of issues to filter the results by'),
            ),
          ),
          types: v.optional(
            v.pipe(v.array(v.any()), v.description('The type of issues to filter the results by')),
          ),
        }),
      ),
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
    v.object({
      groupBy: v.optional(v.picklist(['severity', 'fixable', 'project,[severity|fixable]'])),
      filters: v.optional(
        v.object({
          fixable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              ),
            ),
          ),
          ignored: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              ),
            ),
          ),
          isPatchable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              ),
            ),
          ),
          isPinnable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              ),
            ),
          ),
          isUpgradable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              ),
            ),
          ),
          languages: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The type of languages to filter the results by'),
            ),
          ),
          orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
          patched: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              ),
            ),
          ),
          priorityScore: v.optional(
            v.pipe(
              v.partial(v.object({ max: v.number(), min: v.number() })),
              v.description('The priority score ranging between 0-1000'),
            ),
          ),
          projects: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'The list of project IDs to filter issues by, max projects allowed is 1000',
              ),
            ),
          ),
          severity: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The severity levels of issues to filter the results by'),
            ),
          ),
          types: v.optional(
            v.pipe(v.array(v.any()), v.description('The type of issues to filter the results by')),
          ),
        }),
      ),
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
    v.object({
      from: v.string(),
      to: v.string(),
      filters: v.optional(
        v.object({
          languages: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The type of languages to filter the results by'),
            ),
          ),
          orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
          projects: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'The list of project IDs to filter the results by, max projects allowed is 1000',
              ),
            ),
          ),
        }),
      ),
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
    v.pipe(
      v.partial(
        v.object({
          filters: v.object({
            languages: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter the results by, max projects allowed is 1000',
                ),
              ),
            ),
          }),
        }),
      ),
      v.metadata({
        examples: [
          {
            filters: {
              languages: [
                'node',
                'javascript',
                'ruby',
                'java',
                'scala',
                'python',
                'golang',
                'php',
                'dotnet',
                'swift-objective-c',
                'elixir',
                'docker',
                'linux',
                'dockerfile',
                'terraform',
                'kubernetes',
                'helm',
                'cloudformation',
              ],
              orgs: [],
              projects: [],
            },
          },
        ],
      }),
    ),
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
    v.object({
      from: v.string(),
      to: v.string(),
      groupBy: v.optional(v.picklist(['isPrivate', 'issuesPrevented'])),
      filters: v.optional(
        v.object({
          isPrivate: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
              ),
            ),
          ),
          issuesPrevented: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
              ),
            ),
          ),
          orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
          projects: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'The list of project IDs to filter issues by, max projects allowed is 1000',
              ),
            ),
          ),
        }),
      ),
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
    v.object({
      from: v.string(),
      to: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      sortBy: v.optional(
        v.picklist([
          'severity',
          'issueTitle',
          'projectName',
          'isFixed',
          'isPatched',
          'isIgnored',
          'introducedDate',
          'isUpgradable',
          'isPatchable',
          'priorityScore',
        ]),
      ),
      order: v.optional(v.string()),
      groupBy: v.optional(v.literal('issue')),
      filters: v.optional(
        v.object({
          exploitMaturity: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The exploit maturity levels of issues to filter the results by'),
            ),
          ),
          fixable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              ),
            ),
          ),
          identifier: v.optional(
            v.pipe(
              v.string(),
              v.description('Search term to filter issue name by, or an exact CVE or CWE'),
            ),
          ),
          ignored: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              ),
            ),
          ),
          isFixed: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
              ),
            ),
          ),
          isPatchable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              ),
            ),
          ),
          isPinnable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              ),
            ),
          ),
          isUpgradable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              ),
            ),
          ),
          issues: v.optional(
            v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
          ),
          languages: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The type of languages to filter the results by'),
            ),
          ),
          orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
          patched: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              ),
            ),
          ),
          priorityScore: v.optional(
            v.pipe(
              v.partial(v.object({ max: v.number(), min: v.number() })),
              v.description('The priority score ranging between 0-1000'),
            ),
          ),
          projects: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'The list of project IDs to filter issues by, max projects allowed is 1000',
              ),
            ),
          ),
          severity: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The severity levels of issues to filter the results by'),
            ),
          ),
          types: v.optional(
            v.pipe(v.array(v.any()), v.description('The type of issues to filter the results by')),
          ),
        }),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      sortBy: v.optional(
        v.picklist([
          'severity',
          'issueTitle',
          'projectName',
          'isFixed',
          'isPatched',
          'isIgnored',
          'introducedDate',
          'isUpgradable',
          'isPatchable',
          'priorityScore',
        ]),
      ),
      order: v.optional(v.string()),
      groupBy: v.optional(v.literal('issue')),
      filters: v.optional(
        v.object({
          exploitMaturity: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The exploit maturity levels of issues to filter the results by'),
            ),
          ),
          fixable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              ),
            ),
          ),
          identifier: v.optional(
            v.pipe(
              v.string(),
              v.description('Search term to filter issue name by, or an exact CVE or CWE'),
            ),
          ),
          ignored: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              ),
            ),
          ),
          isFixed: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
              ),
            ),
          ),
          isPatchable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              ),
            ),
          ),
          isPinnable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              ),
            ),
          ),
          isUpgradable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              ),
            ),
          ),
          issues: v.optional(
            v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
          ),
          languages: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The type of languages to filter the results by'),
            ),
          ),
          orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
          patched: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              ),
            ),
          ),
          priorityScore: v.optional(
            v.pipe(
              v.partial(v.object({ max: v.number(), min: v.number() })),
              v.description('The priority score ranging between 0-1000'),
            ),
          ),
          projects: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'The list of project IDs to filter issues by, max projects allowed is 1000',
              ),
            ),
          ),
          severity: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The severity levels of issues to filter the results by'),
            ),
          ),
          types: v.optional(
            v.pipe(v.array(v.any()), v.description('The type of issues to filter the results by')),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
