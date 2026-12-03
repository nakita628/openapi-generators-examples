import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reportingRouter = t.router({
  postReportingCountsIssues: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
        filters: z
          .object({
            fixable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              })
              .exactOptional(),
            ignored: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              })
              .exactOptional(),
            isPatchable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              })
              .exactOptional(),
            isPinnable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              })
              .exactOptional(),
            isUpgradable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              })
              .exactOptional(),
            languages: z
              .array(z.any())
              .meta({ description: 'The type of languages to filter the results by' })
              .exactOptional(),
            orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
            patched: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              })
              .exactOptional(),
            priorityScore: z
              .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
              .meta({ description: 'The priority score ranging between 0-1000' })
              .exactOptional(),
            projects: z
              .any()
              .meta({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              })
              .exactOptional(),
            severity: z
              .array(z.any())
              .meta({ description: 'The severity levels of issues to filter the results by' })
              .exactOptional(),
            types: z
              .array(z.any())
              .meta({ description: 'The type of issues to filter the results by' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              count: z.number().meta({ description: 'The number of issues' }),
              day: z.string().meta({ description: 'The date in the format `YYYY-MM-DD`' }),
              fixable: z
                .object({
                  false: z
                    .number()
                    .meta({ description: 'The number of non-fixable issues' })
                    .exactOptional(),
                  true: z
                    .number()
                    .meta({ description: 'The number of fixable issues' })
                    .exactOptional(),
                })
                .exactOptional(),
              severity: z
                .object({
                  critical: z
                    .number()
                    .meta({ description: 'The number of critical severity issues' })
                    .exactOptional(),
                  high: z
                    .number()
                    .meta({ description: 'The number of high severity issues' })
                    .exactOptional(),
                  low: z
                    .number()
                    .meta({ description: 'The number of low severity issues' })
                    .exactOptional(),
                  medium: z
                    .number()
                    .meta({ description: 'The number of medium severity issues' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of issue counts by day' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsIssuesLatest: t.procedure
    .input(
      z.object({
        groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
        filters: z
          .object({
            fixable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              })
              .exactOptional(),
            ignored: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              })
              .exactOptional(),
            isPatchable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              })
              .exactOptional(),
            isPinnable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              })
              .exactOptional(),
            isUpgradable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              })
              .exactOptional(),
            languages: z
              .array(z.any())
              .meta({ description: 'The type of languages to filter the results by' })
              .exactOptional(),
            orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
            patched: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              })
              .exactOptional(),
            priorityScore: z
              .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
              .meta({ description: 'The priority score ranging between 0-1000' })
              .exactOptional(),
            projects: z
              .any()
              .meta({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              })
              .exactOptional(),
            severity: z
              .array(z.any())
              .meta({ description: 'The severity levels of issues to filter the results by' })
              .exactOptional(),
            types: z
              .array(z.any())
              .meta({ description: 'The type of issues to filter the results by' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              count: z.number().meta({ description: 'The number of issues' }),
              day: z.string().meta({ description: 'The date in the format `YYYY-MM-DD`' }),
              fixable: z
                .object({
                  false: z
                    .number()
                    .meta({ description: 'The number of non-fixable issues' })
                    .exactOptional(),
                  true: z
                    .number()
                    .meta({ description: 'The number of fixable issues' })
                    .exactOptional(),
                })
                .exactOptional(),
              severity: z
                .object({
                  critical: z
                    .number()
                    .meta({ description: 'The number of critical severity issues' })
                    .exactOptional(),
                  high: z
                    .number()
                    .meta({ description: 'The number of high severity issues' })
                    .exactOptional(),
                  low: z
                    .number()
                    .meta({ description: 'The number of low severity issues' })
                    .exactOptional(),
                  medium: z
                    .number()
                    .meta({ description: 'The number of medium severity issues' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of issue counts by day' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjects: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        filters: z
          .object({
            languages: z
              .array(z.any())
              .meta({ description: 'The type of languages to filter the results by' })
              .exactOptional(),
            orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
            projects: z
              .any()
              .meta({
                description:
                  'The list of project IDs to filter the results by, max projects allowed is 1000',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              count: z.number().meta({ description: 'The number of projects' }),
              day: z.string().meta({ description: 'The date in the format `YYYY-MM-DD`' }),
            }),
          )
          .meta({ description: 'A list of project counts by day' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjectsLatest: t.procedure
    .input(
      z
        .object({
          filters: z
            .object({
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              count: z.number().meta({ description: 'The number of projects' }),
              day: z.string().meta({ description: 'The date in the format `YYYY-MM-DD`' }),
            }),
          )
          .meta({ description: 'A list of project counts by day' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsTests: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        groupBy: z.enum(['isPrivate', 'issuesPrevented']).exactOptional(),
        filters: z
          .object({
            isPrivate: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
              })
              .exactOptional(),
            issuesPrevented: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
              })
              .exactOptional(),
            orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
            projects: z
              .any()
              .meta({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              count: z.number().meta({ description: 'The number of tests conducted' }),
              isPrivate: z
                .object({
                  false: z
                    .number()
                    .meta({ description: 'The number of tests conducted against public projects' })
                    .exactOptional(),
                  true: z
                    .number()
                    .meta({ description: 'The number of tests conducted against private projects' })
                    .exactOptional(),
                })
                .exactOptional(),
              issuesPrevented: z
                .object({
                  false: z
                    .number()
                    .meta({
                      description:
                        'The number of tests that did not prevent issues from being introduced',
                    })
                    .exactOptional(),
                  true: z
                    .number()
                    .meta({
                      description:
                        'The number of tests that prevented issues from being introduced',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of test counts' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssues: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        page: z.number().exactOptional(),
        perPage: z.number().exactOptional(),
        sortBy: z
          .enum([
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
          ])
          .exactOptional(),
        order: z.string().exactOptional(),
        groupBy: z.literal('issue').exactOptional(),
        filters: z
          .object({
            exploitMaturity: z
              .array(z.any())
              .meta({
                description: 'The exploit maturity levels of issues to filter the results by',
              })
              .exactOptional(),
            fixable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              })
              .exactOptional(),
            identifier: z
              .string()
              .meta({ description: 'Search term to filter issue name by, or an exact CVE or CWE' })
              .exactOptional(),
            ignored: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              })
              .exactOptional(),
            isFixed: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
              })
              .exactOptional(),
            isPatchable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              })
              .exactOptional(),
            isPinnable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              })
              .exactOptional(),
            isUpgradable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              })
              .exactOptional(),
            issues: z
              .any()
              .meta({ description: 'The list of issue IDs to filter issues by' })
              .exactOptional(),
            languages: z
              .array(z.any())
              .meta({ description: 'The type of languages to filter the results by' })
              .exactOptional(),
            orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
            patched: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              })
              .exactOptional(),
            priorityScore: z
              .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
              .meta({ description: 'The priority score ranging between 0-1000' })
              .exactOptional(),
            projects: z
              .any()
              .meta({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              })
              .exactOptional(),
            severity: z
              .array(z.any())
              .meta({ description: 'The severity levels of issues to filter the results by' })
              .exactOptional(),
            types: z
              .array(z.any())
              .meta({ description: 'The type of issues to filter the results by' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.xor([
              z.object({
                projects: z
                  .array(z.any())
                  .meta({
                    description:
                      'When `groupBy` is used, multiple projects may be returned per issue',
                  }),
              }),
              z.object({
                project: z
                  .object({
                    id: z.string().meta({ description: 'The identifier of the project' }),
                    name: z.string().meta({ description: 'The name of the project' }),
                    packageManager: z
                      .string()
                      .meta({
                        description: 'The package manager for the project (e.g. npm, rubygems etc)',
                      }),
                    source: z
                      .string()
                      .meta({ description: 'The source of the project (e.g. github, heroku etc)' }),
                    targetFile: z
                      .string()
                      .meta({
                        description:
                          'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                      })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        description: 'URL to a page containing information about the project',
                      }),
                  })
                  .meta({
                    description:
                      'When no `groupBy` is used, a single project is returned per issue',
                  }),
              }),
            ]),
          )
          .meta({ description: 'A list of issues' }),
        total: z.number().meta({ description: 'The total number of results found' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssuesLatest: t.procedure
    .input(
      z.object({
        page: z.number().exactOptional(),
        perPage: z.number().exactOptional(),
        sortBy: z
          .enum([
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
          ])
          .exactOptional(),
        order: z.string().exactOptional(),
        groupBy: z.literal('issue').exactOptional(),
        filters: z
          .object({
            exploitMaturity: z
              .array(z.any())
              .meta({
                description: 'The exploit maturity levels of issues to filter the results by',
              })
              .exactOptional(),
            fixable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              })
              .exactOptional(),
            identifier: z
              .string()
              .meta({ description: 'Search term to filter issue name by, or an exact CVE or CWE' })
              .exactOptional(),
            ignored: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              })
              .exactOptional(),
            isFixed: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
              })
              .exactOptional(),
            isPatchable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              })
              .exactOptional(),
            isPinnable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              })
              .exactOptional(),
            isUpgradable: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              })
              .exactOptional(),
            issues: z
              .any()
              .meta({ description: 'The list of issue IDs to filter issues by' })
              .exactOptional(),
            languages: z
              .array(z.any())
              .meta({ description: 'The type of languages to filter the results by' })
              .exactOptional(),
            orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
            patched: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              })
              .exactOptional(),
            priorityScore: z
              .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
              .meta({ description: 'The priority score ranging between 0-1000' })
              .exactOptional(),
            projects: z
              .any()
              .meta({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              })
              .exactOptional(),
            severity: z
              .array(z.any())
              .meta({ description: 'The severity levels of issues to filter the results by' })
              .exactOptional(),
            types: z
              .array(z.any())
              .meta({ description: 'The type of issues to filter the results by' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.xor([
              z.object({
                projects: z
                  .array(z.any())
                  .meta({
                    description:
                      'When `groupBy` is used, multiple projects may be returned per issue',
                  }),
              }),
              z.object({
                project: z
                  .object({
                    id: z.string().meta({ description: 'The identifier of the project' }),
                    name: z.string().meta({ description: 'The name of the project' }),
                    packageManager: z
                      .string()
                      .meta({
                        description: 'The package manager for the project (e.g. npm, rubygems etc)',
                      }),
                    source: z
                      .string()
                      .meta({ description: 'The source of the project (e.g. github, heroku etc)' }),
                    targetFile: z
                      .string()
                      .meta({
                        description:
                          'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                      })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        description: 'URL to a page containing information about the project',
                      }),
                  })
                  .meta({
                    description:
                      'When no `groupBy` is used, a single project is returned per issue',
                  }),
              }),
            ]),
          )
          .meta({ description: 'A list of issues' }),
        total: z.number().meta({ description: 'The total number of results found' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
