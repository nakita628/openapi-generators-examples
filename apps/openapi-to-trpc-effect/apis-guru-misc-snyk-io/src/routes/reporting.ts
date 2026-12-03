import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const reportingRouter = t.router({
  postReportingCountsIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          groupBy: Schema.optionalKey(
            Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              count: Schema.Number.annotate({ description: 'The number of issues' }),
              day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
              fixable: Schema.optionalKey(
                Schema.Struct({
                  false: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of non-fixable issues' }),
                  ),
                  true: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of fixable issues' }),
                  ),
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Struct({
                  critical: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of critical severity issues',
                    }),
                  ),
                  high: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of high severity issues' }),
                  ),
                  low: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of low severity issues' }),
                  ),
                  medium: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of medium severity issues' }),
                  ),
                }),
              ),
            }),
          ).annotate({ description: 'A list of issue counts by day' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsIssuesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupBy: Schema.optionalKey(
            Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              count: Schema.Number.annotate({ description: 'The number of issues' }),
              day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
              fixable: Schema.optionalKey(
                Schema.Struct({
                  false: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of non-fixable issues' }),
                  ),
                  true: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of fixable issues' }),
                  ),
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Struct({
                  critical: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of critical severity issues',
                    }),
                  ),
                  high: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of high severity issues' }),
                  ),
                  low: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of low severity issues' }),
                  ),
                  medium: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The number of medium severity issues' }),
                  ),
                }),
              ),
            }),
          ).annotate({ description: 'A list of issue counts by day' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          filters: Schema.optionalKey(
            Schema.Struct({
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              count: Schema.Number.annotate({ description: 'The number of projects' }),
              day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
            }),
          ).annotate({ description: 'A list of project counts by day' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjectsLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              count: Schema.Number.annotate({ description: 'The number of projects' }),
              day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
            }),
          ).annotate({ description: 'A list of project counts by day' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          groupBy: Schema.optionalKey(Schema.Literals(['isPrivate', 'issuesPrevented'])),
          filters: Schema.optionalKey(
            Schema.Struct({
              isPrivate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                }),
              ),
              issuesPrevented: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              count: Schema.Number.annotate({ description: 'The number of tests conducted' }),
              isPrivate: Schema.optionalKey(
                Schema.Struct({
                  false: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of tests conducted against public projects',
                    }),
                  ),
                  true: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of tests conducted against private projects',
                    }),
                  ),
                }),
              ),
              issuesPrevented: Schema.optionalKey(
                Schema.Struct({
                  false: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The number of tests that did not prevent issues from being introduced',
                    }),
                  ),
                  true: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The number of tests that prevented issues from being introduced',
                    }),
                  ),
                }),
              ),
            }),
          ).annotate({ description: 'A list of test counts' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          page: Schema.optionalKey(Schema.Number),
          perPage: Schema.optionalKey(Schema.Number),
          sortBy: Schema.optionalKey(
            Schema.Literals([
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
          order: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(Schema.Literal('issue')),
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The exploit maturity levels of issues to filter the results by',
                }),
              ),
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isFixed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              issues: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of issue IDs to filter issues by',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Union([
              Schema.Struct({
                projects: Schema.Array(Schema.Unknown).annotate({
                  description:
                    'When `groupBy` is used, multiple projects may be returned per issue',
                }),
              }),
              Schema.Struct({
                project: Schema.Struct({
                  id: Schema.String.annotate({ description: 'The identifier of the project' }),
                  name: Schema.String.annotate({ description: 'The name of the project' }),
                  packageManager: Schema.String.annotate({
                    description: 'The package manager for the project (e.g. npm, rubygems etc)',
                  }),
                  source: Schema.String.annotate({
                    description: 'The source of the project (e.g. github, heroku etc)',
                  }),
                  targetFile: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                    }),
                  ),
                  url: Schema.String.annotate({
                    description: 'URL to a page containing information about the project',
                  }),
                }).annotate({
                  description: 'When no `groupBy` is used, a single project is returned per issue',
                }),
              }),
            ]),
          ).annotate({ description: 'A list of issues' }),
          total: Schema.Number.annotate({ description: 'The total number of results found' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssuesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number),
          perPage: Schema.optionalKey(Schema.Number),
          sortBy: Schema.optionalKey(
            Schema.Literals([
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
          order: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(Schema.Literal('issue')),
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The exploit maturity levels of issues to filter the results by',
                }),
              ),
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isFixed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              issues: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of issue IDs to filter issues by',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Union([
              Schema.Struct({
                projects: Schema.Array(Schema.Unknown).annotate({
                  description:
                    'When `groupBy` is used, multiple projects may be returned per issue',
                }),
              }),
              Schema.Struct({
                project: Schema.Struct({
                  id: Schema.String.annotate({ description: 'The identifier of the project' }),
                  name: Schema.String.annotate({ description: 'The name of the project' }),
                  packageManager: Schema.String.annotate({
                    description: 'The package manager for the project (e.g. npm, rubygems etc)',
                  }),
                  source: Schema.String.annotate({
                    description: 'The source of the project (e.g. github, heroku etc)',
                  }),
                  targetFile: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                    }),
                  ),
                  url: Schema.String.annotate({
                    description: 'URL to a page containing information about the project',
                  }),
                }).annotate({
                  description: 'When no `groupBy` is used, a single project is returned per issue',
                }),
              }),
            ]),
          ).annotate({ description: 'A list of issues' }),
          total: Schema.Number.annotate({ description: 'The total number of results found' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
