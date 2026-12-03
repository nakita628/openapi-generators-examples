import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reportingRouter = t.router({
  postReportingCountsIssues: t.procedure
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
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              count: v.pipe(v.number(), v.description('The number of issues')),
              day: v.pipe(v.string(), v.description('The date in the format `YYYY-MM-DD`')),
              fixable: v.optional(
                v.partial(
                  v.object({
                    false: v.pipe(v.number(), v.description('The number of non-fixable issues')),
                    true: v.pipe(v.number(), v.description('The number of fixable issues')),
                  }),
                ),
              ),
              severity: v.optional(
                v.partial(
                  v.object({
                    critical: v.pipe(
                      v.number(),
                      v.description('The number of critical severity issues'),
                    ),
                    high: v.pipe(v.number(), v.description('The number of high severity issues')),
                    low: v.pipe(v.number(), v.description('The number of low severity issues')),
                    medium: v.pipe(
                      v.number(),
                      v.description('The number of medium severity issues'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description('A list of issue counts by day'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsIssuesLatest: t.procedure
    .input(
      v.partial(
        v.object({
          groupBy: v.picklist(['severity', 'fixable', 'project,[severity|fixable]']),
          filters: v.object({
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
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        }),
      ),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              count: v.pipe(v.number(), v.description('The number of issues')),
              day: v.pipe(v.string(), v.description('The date in the format `YYYY-MM-DD`')),
              fixable: v.optional(
                v.partial(
                  v.object({
                    false: v.pipe(v.number(), v.description('The number of non-fixable issues')),
                    true: v.pipe(v.number(), v.description('The number of fixable issues')),
                  }),
                ),
              ),
              severity: v.optional(
                v.partial(
                  v.object({
                    critical: v.pipe(
                      v.number(),
                      v.description('The number of critical severity issues'),
                    ),
                    high: v.pipe(v.number(), v.description('The number of high severity issues')),
                    low: v.pipe(v.number(), v.description('The number of low severity issues')),
                    medium: v.pipe(
                      v.number(),
                      v.description('The number of medium severity issues'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description('A list of issue counts by day'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjects: t.procedure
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
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              count: v.pipe(v.number(), v.description('The number of projects')),
              day: v.pipe(v.string(), v.description('The date in the format `YYYY-MM-DD`')),
            }),
          ),
          v.description('A list of project counts by day'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjectsLatest: t.procedure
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
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              count: v.pipe(v.number(), v.description('The number of projects')),
              day: v.pipe(v.string(), v.description('The date in the format `YYYY-MM-DD`')),
            }),
          ),
          v.description('A list of project counts by day'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsTests: t.procedure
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
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              count: v.pipe(v.number(), v.description('The number of tests conducted')),
              isPrivate: v.optional(
                v.partial(
                  v.object({
                    false: v.pipe(
                      v.number(),
                      v.description('The number of tests conducted against public projects'),
                    ),
                    true: v.pipe(
                      v.number(),
                      v.description('The number of tests conducted against private projects'),
                    ),
                  }),
                ),
              ),
              issuesPrevented: v.optional(
                v.partial(
                  v.object({
                    false: v.pipe(
                      v.number(),
                      v.description(
                        'The number of tests that did not prevent issues from being introduced',
                      ),
                    ),
                    true: v.pipe(
                      v.number(),
                      v.description(
                        'The number of tests that prevented issues from being introduced',
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description('A list of test counts'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssues: t.procedure
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        page: v.optional(v.number()),
        perPage: v.optional(v.number()),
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
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.union([
              v.object({
                projects: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'When `groupBy` is used, multiple projects may be returned per issue',
                  ),
                ),
              }),
              v.object({
                project: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('The identifier of the project')),
                    name: v.pipe(v.string(), v.description('The name of the project')),
                    packageManager: v.pipe(
                      v.string(),
                      v.description('The package manager for the project (e.g. npm, rubygems etc)'),
                    ),
                    source: v.pipe(
                      v.string(),
                      v.description('The source of the project (e.g. github, heroku etc)'),
                    ),
                    targetFile: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                        ),
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('URL to a page containing information about the project'),
                    ),
                  }),
                  v.description(
                    'When no `groupBy` is used, a single project is returned per issue',
                  ),
                ),
              }),
            ]),
          ),
          v.description('A list of issues'),
        ),
        total: v.pipe(v.number(), v.description('The total number of results found')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssuesLatest: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.number(),
          perPage: v.number(),
          sortBy: v.picklist([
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
          order: v.string(),
          groupBy: v.literal('issue'),
          filters: v.object({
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
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        }),
      ),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.union([
              v.object({
                projects: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'When `groupBy` is used, multiple projects may be returned per issue',
                  ),
                ),
              }),
              v.object({
                project: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('The identifier of the project')),
                    name: v.pipe(v.string(), v.description('The name of the project')),
                    packageManager: v.pipe(
                      v.string(),
                      v.description('The package manager for the project (e.g. npm, rubygems etc)'),
                    ),
                    source: v.pipe(
                      v.string(),
                      v.description('The source of the project (e.g. github, heroku etc)'),
                    ),
                    targetFile: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                        ),
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('URL to a page containing information about the project'),
                    ),
                  }),
                  v.description(
                    'When no `groupBy` is used, a single project is returned per issue',
                  ),
                ),
              }),
            ]),
          ),
          v.description('A list of issues'),
        ),
        total: v.pipe(v.number(), v.description('The total number of results found')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
