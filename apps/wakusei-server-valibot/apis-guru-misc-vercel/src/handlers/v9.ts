import { os } from '@orpc/server'
import * as v from 'valibot'
import { ACLActionSchema, PaginationSchema } from '../components'

export const getV9Projects = os
  .route({
    method: 'GET',
    path: '/v9/projects',
    tags: ['projects'],
    summary: 'Retrieve a list of projects',
    description:
      'Allows to retrieve the list of projects of the authenticated user. The list will be paginated and the provided query parameters allow filtering the returned projects.',
    successDescription: 'The paginated list of projects',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(v.string(), v.description('Query only projects updated after the given timestamp')),
      ),
      gitForkProtection: v.optional(
        v.pipe(
          v.picklist(['1', '0']),
          v.description(
            "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      limit: v.optional(v.pipe(v.string(), v.description('Limit the number of projects returned'))),
      search: v.optional(v.pipe(v.string(), v.description('Search projects by the name field'))),
      repo: v.optional(
        v.pipe(v.string(), v.description('Filter results by repo. Also used for project count')),
      ),
      repoId: v.optional(v.pipe(v.string(), v.description('Filter results by Repository ID.'))),
      repoUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter results by Repository URL.'),
          v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
        ),
      ),
      excludeRepos: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter results by excluding those projects that belong to a repo'),
        ),
      ),
      edgeConfigId: v.optional(
        v.pipe(v.string(), v.description('Filter results by connected Edge Config ID')),
      ),
      edgeConfigTokenId: v.optional(
        v.pipe(v.string(), v.description('Filter results by connected Edge Config Token ID')),
      ),
      connectConfigurationId: v.optional(
        v.pipe(v.string(), v.description('Filter results by linked Connect configuration ID')),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      pagination: PaginationSchema,
      projects: v.array(
        v.object({
          accountId: v.string(),
          analytics: v.optional(
            v.object({
              canceledAt: v.nullable(v.number()),
              disabledAt: v.number(),
              enabledAt: v.number(),
              id: v.string(),
              paidAt: v.optional(v.number()),
              sampleRatePercent: v.optional(v.nullable(v.number())),
              spendLimitInDollars: v.optional(v.nullable(v.number())),
            }),
          ),
          autoExposeSystemEnvs: v.optional(v.boolean()),
          buildCommand: v.optional(v.nullable(v.string())),
          commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
          connectConfigurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          devCommand: v.optional(v.nullable(v.string())),
          directoryListing: v.boolean(),
          enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
          env: v.optional(
            v.array(
              v.object({
                configurationId: v.optional(v.nullable(v.string())),
                createdAt: v.optional(v.number()),
                createdBy: v.optional(v.nullable(v.string())),
                decrypted: v.optional(
                  v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                ),
                edgeConfigId: v.optional(v.nullable(v.string())),
                edgeConfigTokenId: v.optional(v.nullable(v.string())),
                gitBranch: v.optional(v.string()),
                id: v.optional(v.string()),
                key: v.string(),
                target: v.optional(
                  v.union([
                    v.array(
                      v.picklist([
                        'production',
                        'preview',
                        'development',
                        'preview',
                        'development',
                      ]),
                    ),
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ]),
                ),
                type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                updatedAt: v.optional(v.number()),
                updatedBy: v.optional(v.nullable(v.string())),
                value: v.string(),
              }),
            ),
          ),
          framework: v.optional(
            v.nullable(
              v.picklist([
                'blitzjs',
                'nextjs',
                'gatsby',
                'remix',
                'astro',
                'hexo',
                'eleventy',
                'docusaurus-2',
                'docusaurus',
                'preact',
                'solidstart',
                'dojo',
                'ember',
                'vue',
                'scully',
                'ionic-angular',
                'angular',
                'polymer',
                'svelte',
                'sveltekit',
                'sveltekit-1',
                'ionic-react',
                'create-react-app',
                'gridsome',
                'umijs',
                'sapper',
                'saber',
                'stencil',
                'nuxtjs',
                'redwoodjs',
                'hugo',
                'jekyll',
                'brunch',
                'middleman',
                'zola',
                'hydrogen',
                'vite',
                'vitepress',
                'vuepress',
                'parcel',
                'sanity',
              ]),
            ),
          ),
          gitForkProtection: v.optional(v.boolean()),
          hasFloatingAliases: v.optional(v.boolean()),
          id: v.string(),
          installCommand: v.optional(v.nullable(v.string())),
          lastRollbackTarget: v.optional(
            v.nullable(
              v.object({
                fromDeploymentId: v.string(),
                jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
                requestedAt: v.number(),
                toDeploymentId: v.string(),
              }),
            ),
          ),
          latestDeployments: v.optional(
            v.array(
              v.object({
                alias: v.optional(v.array(v.string())),
                aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
                aliasError: v.optional(
                  v.nullable(v.object({ code: v.string(), message: v.string() })),
                ),
                aliasFinal: v.optional(v.nullable(v.string())),
                automaticAliases: v.optional(v.array(v.string())),
                buildingAt: v.optional(v.number()),
                builds: v.optional(
                  v.array(
                    v.object({
                      dest: v.optional(v.string()),
                      src: v.optional(v.string()),
                      use: v.string(),
                    }),
                  ),
                ),
                checksConclusion: v.optional(
                  v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
                ),
                checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
                createdAt: v.number(),
                createdIn: v.string(),
                creator: v.nullable(
                  v.object({
                    email: v.string(),
                    githubLogin: v.optional(v.string()),
                    gitlabLogin: v.optional(v.string()),
                    uid: v.string(),
                    username: v.string(),
                  }),
                ),
                deploymentHostname: v.string(),
                forced: v.optional(v.boolean()),
                id: v.string(),
                meta: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Construct a type with a set of properties K of type T'),
                  ),
                ),
                monorepoManager: v.optional(v.nullable(v.string())),
                name: v.string(),
                plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
                previewCommentsEnabled: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Whether or not preview comments are enabled for the deployment'),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                private: v.boolean(),
                readyAt: v.optional(v.number()),
                readyState: v.picklist([
                  'BUILDING',
                  'ERROR',
                  'INITIALIZING',
                  'QUEUED',
                  'READY',
                  'CANCELED',
                ]),
                requestedAt: v.optional(v.number()),
                target: v.optional(v.nullable(v.string())),
                teamId: v.optional(v.nullable(v.string())),
                type: v.literal('LAMBDAS'),
                url: v.string(),
                userId: v.string(),
                withCache: v.optional(v.boolean()),
              }),
            ),
          ),
          link: v.optional(
            v.union([
              v.object({
                createdAt: v.optional(v.number()),
                deployHooks: v.array(
                  v.object({
                    createdAt: v.optional(v.number()),
                    id: v.string(),
                    name: v.string(),
                    ref: v.string(),
                    url: v.string(),
                  }),
                ),
                gitCredentialId: v.optional(v.string()),
                org: v.optional(v.string()),
                productionBranch: v.optional(v.string()),
                repo: v.optional(v.string()),
                repoId: v.optional(v.number()),
                sourceless: v.optional(v.boolean()),
                type: v.optional(v.literal('github')),
                updatedAt: v.optional(v.number()),
              }),
              v.object({
                createdAt: v.optional(v.number()),
                deployHooks: v.array(
                  v.object({
                    createdAt: v.optional(v.number()),
                    id: v.string(),
                    name: v.string(),
                    ref: v.string(),
                    url: v.string(),
                  }),
                ),
                gitCredentialId: v.optional(v.string()),
                productionBranch: v.optional(v.string()),
                projectId: v.optional(v.string()),
                projectName: v.optional(v.string()),
                projectNameWithNamespace: v.optional(v.string()),
                projectNamespace: v.optional(v.string()),
                projectUrl: v.optional(v.string()),
                sourceless: v.optional(v.boolean()),
                type: v.optional(v.literal('gitlab')),
                updatedAt: v.optional(v.number()),
              }),
              v.object({
                createdAt: v.optional(v.number()),
                deployHooks: v.array(
                  v.object({
                    createdAt: v.optional(v.number()),
                    id: v.string(),
                    name: v.string(),
                    ref: v.string(),
                    url: v.string(),
                  }),
                ),
                gitCredentialId: v.optional(v.string()),
                name: v.optional(v.string()),
                owner: v.optional(v.string()),
                productionBranch: v.optional(v.string()),
                slug: v.optional(v.string()),
                sourceless: v.optional(v.boolean()),
                type: v.optional(v.literal('bitbucket')),
                updatedAt: v.optional(v.number()),
                uuid: v.optional(v.string()),
                workspaceUuid: v.optional(v.string()),
              }),
            ]),
          ),
          live: v.optional(v.boolean()),
          name: v.string(),
          nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
          outputDirectory: v.optional(v.nullable(v.string())),
          passwordProtection: v.optional(
            v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
          ),
          permissions: v.optional(
            v.partial(
              v.object({
                Monitoring: v.array(ACLActionSchema),
                aliasGlobal: v.array(ACLActionSchema),
                aliasProject: v.array(ACLActionSchema),
                aliasProtectionBypass: v.array(ACLActionSchema),
                analytics: v.array(ACLActionSchema),
                analyticsSampling: v.array(ACLActionSchema),
                analyticsUsage: v.array(ACLActionSchema),
                auditLog: v.array(ACLActionSchema),
                awsBillingIntegration: v.array(ACLActionSchema),
                billingAddress: v.array(ACLActionSchema),
                billingInformation: v.array(ACLActionSchema),
                billingInvoice: v.array(ACLActionSchema),
                billingInvoiceEmailRecipient: v.array(ACLActionSchema),
                billingInvoiceLanguage: v.array(ACLActionSchema),
                billingPlan: v.array(ACLActionSchema),
                billingPurchaseOrder: v.array(ACLActionSchema),
                billingTaxId: v.array(ACLActionSchema),
                cacheArtifact: v.array(ACLActionSchema),
                cacheArtifactUsageEvent: v.array(ACLActionSchema),
                concurrentBuilds: v.array(ACLActionSchema),
                connect: v.array(ACLActionSchema),
                connectConfiguration: v.array(ACLActionSchema),
                connectConfigurationLink: v.array(ACLActionSchema),
                deployment: v.array(ACLActionSchema),
                deploymentCheck: v.array(ACLActionSchema),
                deploymentCheckPreview: v.array(ACLActionSchema),
                deploymentPreview: v.array(ACLActionSchema),
                deploymentPrivate: v.array(ACLActionSchema),
                deploymentProductionGit: v.array(ACLActionSchema),
                deploymentRollback: v.array(ACLActionSchema),
                domain: v.array(ACLActionSchema),
                domainAcceptDelegation: v.array(ACLActionSchema),
                domainAuthCodes: v.array(ACLActionSchema),
                domainCertificate: v.array(ACLActionSchema),
                domainCheckConfig: v.array(ACLActionSchema),
                domainMove: v.array(ACLActionSchema),
                domainPurchase: v.array(ACLActionSchema),
                domainRecord: v.array(ACLActionSchema),
                domainTransferIn: v.array(ACLActionSchema),
                edgeConfig: v.array(ACLActionSchema),
                edgeConfigItem: v.array(ACLActionSchema),
                edgeConfigToken: v.array(ACLActionSchema),
                endpointVerification: v.array(ACLActionSchema),
                event: v.array(ACLActionSchema),
                fileUpload: v.array(ACLActionSchema),
                gitRepository: v.array(ACLActionSchema),
                integration: v.array(ACLActionSchema),
                integrationConfiguration: v.array(ACLActionSchema),
                integrationConfigurationProjects: v.array(ACLActionSchema),
                integrationConfigurationTransfer: v.array(ACLActionSchema),
                integrationVercelConfigurationOverride: v.array(ACLActionSchema),
                job: v.array(ACLActionSchema),
                logDrain: v.array(ACLActionSchema),
                monitoringChart: v.array(ACLActionSchema),
                monitoringQuery: v.array(ACLActionSchema),
                notificationDomainConfiguration: v.array(ACLActionSchema),
                notificationDomainExpire: v.array(ACLActionSchema),
                notificationDomainMoved: v.array(ACLActionSchema),
                notificationDomainPurchase: v.array(ACLActionSchema),
                notificationDomainRenewal: v.array(ACLActionSchema),
                notificationDomainTransfer: v.array(ACLActionSchema),
                notificationDomainUnverified: v.array(ACLActionSchema),
                notificationPaymentFailed: v.array(ACLActionSchema),
                notificationSpendCap: v.array(ACLActionSchema),
                notificationUsageAlert: v.array(ACLActionSchema),
                openTelemetryEndpoint: v.array(ACLActionSchema),
                passwordProtection: v.array(ACLActionSchema),
                paymentMethod: v.array(ACLActionSchema),
                permissions: v.array(ACLActionSchema),
                previewDeploymentSuffix: v.array(ACLActionSchema),
                proTrialOnboarding: v.array(ACLActionSchema),
                project: v.array(ACLActionSchema),
                projectDeploymentHook: v.array(ACLActionSchema),
                projectDomain: v.array(ACLActionSchema),
                projectDomainMove: v.array(ACLActionSchema),
                projectEnvVars: v.array(ACLActionSchema),
                projectEnvVarsProduction: v.array(ACLActionSchema),
                projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
                projectIntegrationConfiguration: v.array(ACLActionSchema),
                projectLink: v.array(ACLActionSchema),
                projectMember: v.array(ACLActionSchema),
                projectProductionBranch: v.array(ACLActionSchema),
                projectProtectionBypass: v.array(ACLActionSchema),
                projectTransfer: v.array(ACLActionSchema),
                rateLimit: v.array(ACLActionSchema),
                redis: v.array(ACLActionSchema),
                remoteCaching: v.array(ACLActionSchema),
                samlConfig: v.array(ACLActionSchema),
                secret: v.array(ACLActionSchema),
                sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
                sharedEnvVars: v.array(ACLActionSchema),
                sharedEnvVarsProduction: v.array(ACLActionSchema),
                spendCapConfiguration: v.array(ACLActionSchema),
                spendCapState: v.array(ACLActionSchema),
                supportCase: v.array(ACLActionSchema),
                supportCaseComment: v.array(ACLActionSchema),
                team: v.array(ACLActionSchema),
                teamAccessRequest: v.array(ACLActionSchema),
                teamFellowMembership: v.array(ACLActionSchema),
                teamInvite: v.array(ACLActionSchema),
                teamInviteCode: v.array(ACLActionSchema),
                teamJoin: v.array(ACLActionSchema),
                teamOwnMembership: v.array(ACLActionSchema),
                teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
                token: v.array(ACLActionSchema),
                usage: v.array(ACLActionSchema),
                user: v.array(ACLActionSchema),
                userConnection: v.array(ACLActionSchema),
                webAnalytics: v.array(ACLActionSchema),
                webhook: v.array(ACLActionSchema),
                'webhook-event': v.array(ACLActionSchema),
              }),
            ),
          ),
          protectionBypass: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
            ),
          ),
          publicSource: v.optional(v.nullable(v.boolean())),
          rootDirectory: v.optional(v.nullable(v.string())),
          serverlessFunctionRegion: v.optional(v.nullable(v.string())),
          skipGitConnectDuringLink: v.optional(v.boolean()),
          sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
          ssoProtection: v.optional(
            v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
          ),
          targets: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description("An object containing the deployment's metadata"),
                  v.metadata({ examples: [{ foo: 'bar' }] }),
                ),
              ),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          transferCompletedAt: v.optional(v.number()),
          transferStartedAt: v.optional(v.number()),
          transferToAccountId: v.optional(v.string()),
          transferredFromAccountId: v.optional(v.string()),
          updatedAt: v.optional(v.number()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV9Projects = os
  .route({
    method: 'POST',
    path: '/v9/projects',
    tags: ['projects'],
    summary: 'Create a new project',
    description:
      'Allows to create a new project with the provided configuration. It only requires the project `name` but more configuration can be provided to override the defaults.',
    successDescription: 'The project was successfuly created',
  })
  .input(
    v.object({
      teamId: v.optional(v.string()),
      buildCommand: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      commandForIgnoringBuildStep: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
      devCommand: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      environmentVariables: v.optional(
        v.pipe(
          v.array(
            v.object({
              gitBranch: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(250)),
                  v.description('The git branch of the environment variable'),
                  v.metadata({ examples: ['feature-1'] }),
                ),
              ),
              key: v.pipe(v.string(), v.description('Name of the ENV variable')),
              target: v.pipe(
                v.union([
                  v.picklist([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                  v.array(
                    v.picklist([
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ]),
                  ),
                ]),
                v.description(
                  'Deployment Target or Targets in which the ENV variable will be used',
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.picklist(['system', 'secret', 'encrypted', 'plain']),
                  v.description('Type of the ENV variable'),
                ),
              ),
              value: v.pipe(v.string(), v.description('Value for the ENV variable')),
            }),
          ),
          v.description('Collection of ENV Variables the Project will use'),
        ),
      ),
      framework: v.optional(
        v.pipe(
          v.union([
            v.null(),
            v.literal('blitzjs'),
            v.literal('nextjs'),
            v.literal('gatsby'),
            v.literal('remix'),
            v.literal('astro'),
            v.literal('hexo'),
            v.literal('eleventy'),
            v.literal('docusaurus-2'),
            v.literal('docusaurus'),
            v.literal('preact'),
            v.literal('solidstart'),
            v.literal('dojo'),
            v.literal('ember'),
            v.literal('vue'),
            v.literal('scully'),
            v.literal('ionic-angular'),
            v.literal('angular'),
            v.literal('polymer'),
            v.literal('svelte'),
            v.literal('sveltekit'),
            v.literal('sveltekit-1'),
            v.literal('ionic-react'),
            v.literal('create-react-app'),
            v.literal('gridsome'),
            v.literal('umijs'),
            v.literal('sapper'),
            v.literal('saber'),
            v.literal('stencil'),
            v.literal('nuxtjs'),
            v.literal('redwoodjs'),
            v.literal('hugo'),
            v.literal('jekyll'),
            v.literal('brunch'),
            v.literal('middleman'),
            v.literal('zola'),
            v.literal('hydrogen'),
            v.literal('vite'),
            v.literal('vitepress'),
            v.literal('vuepress'),
            v.literal('parcel'),
            v.literal('sanity'),
          ]),
          v.description(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        ),
      ),
      gitRepository: v.optional(
        v.pipe(
          v.object({
            repo: v.pipe(
              v.string(),
              v.description('The name of the git repository. For example: \\"vercel/next.js\\"'),
            ),
            type: v.pipe(
              v.picklist(['github', 'gitlab', 'bitbucket']),
              v.description('The Git Provider of the repository'),
            ),
          }),
          v.description(
            'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
          ),
        ),
      ),
      installCommand: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
        v.description('The desired name for the project'),
        v.metadata({ examples: ['a-project-name'] }),
      ),
      outputDirectory: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      publicSource: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Specifies whether the source code and logs of the deployments for this project should be public or not',
          ),
        ),
      ),
      rootDirectory: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        ),
      ),
      serverlessFunctionRegion: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
          v.description('The region to deploy Serverless Functions in this project'),
        ),
      ),
      skipGitConnectDuringLink: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      accountId: v.string(),
      analytics: v.optional(
        v.object({
          canceledAt: v.nullable(v.number()),
          disabledAt: v.number(),
          enabledAt: v.number(),
          id: v.string(),
          paidAt: v.optional(v.number()),
          sampleRatePercent: v.optional(v.nullable(v.number())),
          spendLimitInDollars: v.optional(v.nullable(v.number())),
        }),
      ),
      autoExposeSystemEnvs: v.optional(v.boolean()),
      buildCommand: v.optional(v.nullable(v.string())),
      commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
      connectConfigurationId: v.optional(v.nullable(v.string())),
      createdAt: v.optional(v.number()),
      devCommand: v.optional(v.nullable(v.string())),
      directoryListing: v.boolean(),
      enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
      env: v.optional(
        v.array(
          v.object({
            configurationId: v.optional(v.nullable(v.string())),
            createdAt: v.optional(v.number()),
            createdBy: v.optional(v.nullable(v.string())),
            decrypted: v.optional(
              v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            ),
            edgeConfigId: v.optional(v.nullable(v.string())),
            edgeConfigTokenId: v.optional(v.nullable(v.string())),
            gitBranch: v.optional(v.string()),
            id: v.optional(v.string()),
            key: v.string(),
            target: v.optional(
              v.union([
                v.array(
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ),
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ]),
            ),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.optional(v.number()),
            updatedBy: v.optional(v.nullable(v.string())),
            value: v.string(),
          }),
        ),
      ),
      framework: v.optional(
        v.nullable(
          v.picklist([
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ]),
        ),
      ),
      gitForkProtection: v.optional(v.boolean()),
      hasFloatingAliases: v.optional(v.boolean()),
      id: v.string(),
      installCommand: v.optional(v.nullable(v.string())),
      lastRollbackTarget: v.optional(
        v.nullable(
          v.object({
            fromDeploymentId: v.string(),
            jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
            requestedAt: v.number(),
            toDeploymentId: v.string(),
          }),
        ),
      ),
      latestDeployments: v.optional(
        v.array(
          v.object({
            alias: v.optional(v.array(v.string())),
            aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
            aliasError: v.optional(v.nullable(v.object({ code: v.string(), message: v.string() }))),
            aliasFinal: v.optional(v.nullable(v.string())),
            automaticAliases: v.optional(v.array(v.string())),
            buildingAt: v.optional(v.number()),
            builds: v.optional(
              v.array(
                v.object({
                  dest: v.optional(v.string()),
                  src: v.optional(v.string()),
                  use: v.string(),
                }),
              ),
            ),
            checksConclusion: v.optional(
              v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
            ),
            checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
            createdAt: v.number(),
            createdIn: v.string(),
            creator: v.nullable(
              v.object({
                email: v.string(),
                githubLogin: v.optional(v.string()),
                gitlabLogin: v.optional(v.string()),
                uid: v.string(),
                username: v.string(),
              }),
            ),
            deploymentHostname: v.string(),
            forced: v.optional(v.boolean()),
            id: v.string(),
            meta: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Construct a type with a set of properties K of type T'),
              ),
            ),
            monorepoManager: v.optional(v.nullable(v.string())),
            name: v.string(),
            plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
            previewCommentsEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether or not preview comments are enabled for the deployment'),
                v.metadata({ examples: [false] }),
              ),
            ),
            private: v.boolean(),
            readyAt: v.optional(v.number()),
            readyState: v.picklist([
              'BUILDING',
              'ERROR',
              'INITIALIZING',
              'QUEUED',
              'READY',
              'CANCELED',
            ]),
            requestedAt: v.optional(v.number()),
            target: v.optional(v.nullable(v.string())),
            teamId: v.optional(v.nullable(v.string())),
            type: v.literal('LAMBDAS'),
            url: v.string(),
            userId: v.string(),
            withCache: v.optional(v.boolean()),
          }),
        ),
      ),
      link: v.optional(
        v.union([
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            org: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            repo: v.optional(v.string()),
            repoId: v.optional(v.number()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('github')),
            updatedAt: v.optional(v.number()),
          }),
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            projectId: v.optional(v.string()),
            projectName: v.optional(v.string()),
            projectNameWithNamespace: v.optional(v.string()),
            projectNamespace: v.optional(v.string()),
            projectUrl: v.optional(v.string()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('gitlab')),
            updatedAt: v.optional(v.number()),
          }),
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            name: v.optional(v.string()),
            owner: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            slug: v.optional(v.string()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('bitbucket')),
            updatedAt: v.optional(v.number()),
            uuid: v.optional(v.string()),
            workspaceUuid: v.optional(v.string()),
          }),
        ]),
      ),
      live: v.optional(v.boolean()),
      name: v.string(),
      nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
      outputDirectory: v.optional(v.nullable(v.string())),
      passwordProtection: v.optional(
        v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
      ),
      permissions: v.optional(
        v.partial(
          v.object({
            Monitoring: v.array(ACLActionSchema),
            aliasGlobal: v.array(ACLActionSchema),
            aliasProject: v.array(ACLActionSchema),
            aliasProtectionBypass: v.array(ACLActionSchema),
            analytics: v.array(ACLActionSchema),
            analyticsSampling: v.array(ACLActionSchema),
            analyticsUsage: v.array(ACLActionSchema),
            auditLog: v.array(ACLActionSchema),
            awsBillingIntegration: v.array(ACLActionSchema),
            billingAddress: v.array(ACLActionSchema),
            billingInformation: v.array(ACLActionSchema),
            billingInvoice: v.array(ACLActionSchema),
            billingInvoiceEmailRecipient: v.array(ACLActionSchema),
            billingInvoiceLanguage: v.array(ACLActionSchema),
            billingPlan: v.array(ACLActionSchema),
            billingPurchaseOrder: v.array(ACLActionSchema),
            billingTaxId: v.array(ACLActionSchema),
            cacheArtifact: v.array(ACLActionSchema),
            cacheArtifactUsageEvent: v.array(ACLActionSchema),
            concurrentBuilds: v.array(ACLActionSchema),
            connect: v.array(ACLActionSchema),
            connectConfiguration: v.array(ACLActionSchema),
            connectConfigurationLink: v.array(ACLActionSchema),
            deployment: v.array(ACLActionSchema),
            deploymentCheck: v.array(ACLActionSchema),
            deploymentCheckPreview: v.array(ACLActionSchema),
            deploymentPreview: v.array(ACLActionSchema),
            deploymentPrivate: v.array(ACLActionSchema),
            deploymentProductionGit: v.array(ACLActionSchema),
            deploymentRollback: v.array(ACLActionSchema),
            domain: v.array(ACLActionSchema),
            domainAcceptDelegation: v.array(ACLActionSchema),
            domainAuthCodes: v.array(ACLActionSchema),
            domainCertificate: v.array(ACLActionSchema),
            domainCheckConfig: v.array(ACLActionSchema),
            domainMove: v.array(ACLActionSchema),
            domainPurchase: v.array(ACLActionSchema),
            domainRecord: v.array(ACLActionSchema),
            domainTransferIn: v.array(ACLActionSchema),
            edgeConfig: v.array(ACLActionSchema),
            edgeConfigItem: v.array(ACLActionSchema),
            edgeConfigToken: v.array(ACLActionSchema),
            endpointVerification: v.array(ACLActionSchema),
            event: v.array(ACLActionSchema),
            fileUpload: v.array(ACLActionSchema),
            gitRepository: v.array(ACLActionSchema),
            integration: v.array(ACLActionSchema),
            integrationConfiguration: v.array(ACLActionSchema),
            integrationConfigurationProjects: v.array(ACLActionSchema),
            integrationConfigurationTransfer: v.array(ACLActionSchema),
            integrationVercelConfigurationOverride: v.array(ACLActionSchema),
            job: v.array(ACLActionSchema),
            logDrain: v.array(ACLActionSchema),
            monitoringChart: v.array(ACLActionSchema),
            monitoringQuery: v.array(ACLActionSchema),
            notificationDomainConfiguration: v.array(ACLActionSchema),
            notificationDomainExpire: v.array(ACLActionSchema),
            notificationDomainMoved: v.array(ACLActionSchema),
            notificationDomainPurchase: v.array(ACLActionSchema),
            notificationDomainRenewal: v.array(ACLActionSchema),
            notificationDomainTransfer: v.array(ACLActionSchema),
            notificationDomainUnverified: v.array(ACLActionSchema),
            notificationPaymentFailed: v.array(ACLActionSchema),
            notificationSpendCap: v.array(ACLActionSchema),
            notificationUsageAlert: v.array(ACLActionSchema),
            openTelemetryEndpoint: v.array(ACLActionSchema),
            passwordProtection: v.array(ACLActionSchema),
            paymentMethod: v.array(ACLActionSchema),
            permissions: v.array(ACLActionSchema),
            previewDeploymentSuffix: v.array(ACLActionSchema),
            proTrialOnboarding: v.array(ACLActionSchema),
            project: v.array(ACLActionSchema),
            projectDeploymentHook: v.array(ACLActionSchema),
            projectDomain: v.array(ACLActionSchema),
            projectDomainMove: v.array(ACLActionSchema),
            projectEnvVars: v.array(ACLActionSchema),
            projectEnvVarsProduction: v.array(ACLActionSchema),
            projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
            projectIntegrationConfiguration: v.array(ACLActionSchema),
            projectLink: v.array(ACLActionSchema),
            projectMember: v.array(ACLActionSchema),
            projectProductionBranch: v.array(ACLActionSchema),
            projectProtectionBypass: v.array(ACLActionSchema),
            projectTransfer: v.array(ACLActionSchema),
            rateLimit: v.array(ACLActionSchema),
            redis: v.array(ACLActionSchema),
            remoteCaching: v.array(ACLActionSchema),
            samlConfig: v.array(ACLActionSchema),
            secret: v.array(ACLActionSchema),
            sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
            sharedEnvVars: v.array(ACLActionSchema),
            sharedEnvVarsProduction: v.array(ACLActionSchema),
            spendCapConfiguration: v.array(ACLActionSchema),
            spendCapState: v.array(ACLActionSchema),
            supportCase: v.array(ACLActionSchema),
            supportCaseComment: v.array(ACLActionSchema),
            team: v.array(ACLActionSchema),
            teamAccessRequest: v.array(ACLActionSchema),
            teamFellowMembership: v.array(ACLActionSchema),
            teamInvite: v.array(ACLActionSchema),
            teamInviteCode: v.array(ACLActionSchema),
            teamJoin: v.array(ACLActionSchema),
            teamOwnMembership: v.array(ACLActionSchema),
            teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
            token: v.array(ACLActionSchema),
            usage: v.array(ACLActionSchema),
            user: v.array(ACLActionSchema),
            userConnection: v.array(ACLActionSchema),
            webAnalytics: v.array(ACLActionSchema),
            webhook: v.array(ACLActionSchema),
            'webhook-event': v.array(ACLActionSchema),
          }),
        ),
      ),
      protectionBypass: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Construct a type with a set of properties K of type T'),
        ),
      ),
      publicSource: v.optional(v.nullable(v.boolean())),
      rootDirectory: v.optional(v.nullable(v.string())),
      serverlessFunctionRegion: v.optional(v.nullable(v.string())),
      skipGitConnectDuringLink: v.optional(v.boolean()),
      sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
      ssoProtection: v.optional(
        v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
      ),
      targets: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
      ),
      transferCompletedAt: v.optional(v.number()),
      transferStartedAt: v.optional(v.number()),
      transferToAccountId: v.optional(v.string()),
      transferredFromAccountId: v.optional(v.string()),
      updatedAt: v.optional(v.number()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV9ProjectsIdOrName = os
  .route({
    method: 'GET',
    path: '/v9/projects/{idOrName}',
    tags: ['projects'],
    summary: 'Find a project by id or name',
    description:
      'Get the information for a specific project by passing either the project `id` or `name` in the URL.',
    successDescription: 'The project information',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.union([
          v.string(),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ]),
        v.description('The unique project identifier or the project name'),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      accountId: v.string(),
      analytics: v.optional(
        v.object({
          canceledAt: v.nullable(v.number()),
          disabledAt: v.number(),
          enabledAt: v.number(),
          id: v.string(),
          paidAt: v.optional(v.number()),
          sampleRatePercent: v.optional(v.nullable(v.number())),
          spendLimitInDollars: v.optional(v.nullable(v.number())),
        }),
      ),
      autoExposeSystemEnvs: v.optional(v.boolean()),
      buildCommand: v.optional(v.nullable(v.string())),
      commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
      connectConfigurationId: v.optional(v.nullable(v.string())),
      createdAt: v.optional(v.number()),
      devCommand: v.optional(v.nullable(v.string())),
      directoryListing: v.boolean(),
      enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
      env: v.optional(
        v.array(
          v.object({
            configurationId: v.optional(v.nullable(v.string())),
            createdAt: v.optional(v.number()),
            createdBy: v.optional(v.nullable(v.string())),
            decrypted: v.optional(
              v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            ),
            edgeConfigId: v.optional(v.nullable(v.string())),
            edgeConfigTokenId: v.optional(v.nullable(v.string())),
            gitBranch: v.optional(v.string()),
            id: v.optional(v.string()),
            key: v.string(),
            target: v.optional(
              v.union([
                v.array(
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ),
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ]),
            ),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.optional(v.number()),
            updatedBy: v.optional(v.nullable(v.string())),
            value: v.string(),
          }),
        ),
      ),
      framework: v.optional(
        v.nullable(
          v.picklist([
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ]),
        ),
      ),
      gitForkProtection: v.optional(v.boolean()),
      hasFloatingAliases: v.optional(v.boolean()),
      id: v.string(),
      installCommand: v.optional(v.nullable(v.string())),
      lastRollbackTarget: v.optional(
        v.nullable(
          v.object({
            fromDeploymentId: v.string(),
            jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
            requestedAt: v.number(),
            toDeploymentId: v.string(),
          }),
        ),
      ),
      latestDeployments: v.optional(
        v.array(
          v.object({
            alias: v.optional(v.array(v.string())),
            aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
            aliasError: v.optional(v.nullable(v.object({ code: v.string(), message: v.string() }))),
            aliasFinal: v.optional(v.nullable(v.string())),
            automaticAliases: v.optional(v.array(v.string())),
            buildingAt: v.optional(v.number()),
            builds: v.optional(
              v.array(
                v.object({
                  dest: v.optional(v.string()),
                  src: v.optional(v.string()),
                  use: v.string(),
                }),
              ),
            ),
            checksConclusion: v.optional(
              v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
            ),
            checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
            createdAt: v.number(),
            createdIn: v.string(),
            creator: v.nullable(
              v.object({
                email: v.string(),
                githubLogin: v.optional(v.string()),
                gitlabLogin: v.optional(v.string()),
                uid: v.string(),
                username: v.string(),
              }),
            ),
            deploymentHostname: v.string(),
            forced: v.optional(v.boolean()),
            id: v.string(),
            meta: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Construct a type with a set of properties K of type T'),
              ),
            ),
            monorepoManager: v.optional(v.nullable(v.string())),
            name: v.string(),
            plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
            previewCommentsEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether or not preview comments are enabled for the deployment'),
                v.metadata({ examples: [false] }),
              ),
            ),
            private: v.boolean(),
            readyAt: v.optional(v.number()),
            readyState: v.picklist([
              'BUILDING',
              'ERROR',
              'INITIALIZING',
              'QUEUED',
              'READY',
              'CANCELED',
            ]),
            requestedAt: v.optional(v.number()),
            target: v.optional(v.nullable(v.string())),
            teamId: v.optional(v.nullable(v.string())),
            type: v.literal('LAMBDAS'),
            url: v.string(),
            userId: v.string(),
            withCache: v.optional(v.boolean()),
          }),
        ),
      ),
      link: v.optional(
        v.union([
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            org: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            repo: v.optional(v.string()),
            repoId: v.optional(v.number()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('github')),
            updatedAt: v.optional(v.number()),
          }),
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            projectId: v.optional(v.string()),
            projectName: v.optional(v.string()),
            projectNameWithNamespace: v.optional(v.string()),
            projectNamespace: v.optional(v.string()),
            projectUrl: v.optional(v.string()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('gitlab')),
            updatedAt: v.optional(v.number()),
          }),
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            name: v.optional(v.string()),
            owner: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            slug: v.optional(v.string()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('bitbucket')),
            updatedAt: v.optional(v.number()),
            uuid: v.optional(v.string()),
            workspaceUuid: v.optional(v.string()),
          }),
        ]),
      ),
      live: v.optional(v.boolean()),
      name: v.string(),
      nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
      outputDirectory: v.optional(v.nullable(v.string())),
      passwordProtection: v.optional(
        v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
      ),
      permissions: v.optional(
        v.partial(
          v.object({
            Monitoring: v.array(ACLActionSchema),
            aliasGlobal: v.array(ACLActionSchema),
            aliasProject: v.array(ACLActionSchema),
            aliasProtectionBypass: v.array(ACLActionSchema),
            analytics: v.array(ACLActionSchema),
            analyticsSampling: v.array(ACLActionSchema),
            analyticsUsage: v.array(ACLActionSchema),
            auditLog: v.array(ACLActionSchema),
            awsBillingIntegration: v.array(ACLActionSchema),
            billingAddress: v.array(ACLActionSchema),
            billingInformation: v.array(ACLActionSchema),
            billingInvoice: v.array(ACLActionSchema),
            billingInvoiceEmailRecipient: v.array(ACLActionSchema),
            billingInvoiceLanguage: v.array(ACLActionSchema),
            billingPlan: v.array(ACLActionSchema),
            billingPurchaseOrder: v.array(ACLActionSchema),
            billingTaxId: v.array(ACLActionSchema),
            cacheArtifact: v.array(ACLActionSchema),
            cacheArtifactUsageEvent: v.array(ACLActionSchema),
            concurrentBuilds: v.array(ACLActionSchema),
            connect: v.array(ACLActionSchema),
            connectConfiguration: v.array(ACLActionSchema),
            connectConfigurationLink: v.array(ACLActionSchema),
            deployment: v.array(ACLActionSchema),
            deploymentCheck: v.array(ACLActionSchema),
            deploymentCheckPreview: v.array(ACLActionSchema),
            deploymentPreview: v.array(ACLActionSchema),
            deploymentPrivate: v.array(ACLActionSchema),
            deploymentProductionGit: v.array(ACLActionSchema),
            deploymentRollback: v.array(ACLActionSchema),
            domain: v.array(ACLActionSchema),
            domainAcceptDelegation: v.array(ACLActionSchema),
            domainAuthCodes: v.array(ACLActionSchema),
            domainCertificate: v.array(ACLActionSchema),
            domainCheckConfig: v.array(ACLActionSchema),
            domainMove: v.array(ACLActionSchema),
            domainPurchase: v.array(ACLActionSchema),
            domainRecord: v.array(ACLActionSchema),
            domainTransferIn: v.array(ACLActionSchema),
            edgeConfig: v.array(ACLActionSchema),
            edgeConfigItem: v.array(ACLActionSchema),
            edgeConfigToken: v.array(ACLActionSchema),
            endpointVerification: v.array(ACLActionSchema),
            event: v.array(ACLActionSchema),
            fileUpload: v.array(ACLActionSchema),
            gitRepository: v.array(ACLActionSchema),
            integration: v.array(ACLActionSchema),
            integrationConfiguration: v.array(ACLActionSchema),
            integrationConfigurationProjects: v.array(ACLActionSchema),
            integrationConfigurationTransfer: v.array(ACLActionSchema),
            integrationVercelConfigurationOverride: v.array(ACLActionSchema),
            job: v.array(ACLActionSchema),
            logDrain: v.array(ACLActionSchema),
            monitoringChart: v.array(ACLActionSchema),
            monitoringQuery: v.array(ACLActionSchema),
            notificationDomainConfiguration: v.array(ACLActionSchema),
            notificationDomainExpire: v.array(ACLActionSchema),
            notificationDomainMoved: v.array(ACLActionSchema),
            notificationDomainPurchase: v.array(ACLActionSchema),
            notificationDomainRenewal: v.array(ACLActionSchema),
            notificationDomainTransfer: v.array(ACLActionSchema),
            notificationDomainUnverified: v.array(ACLActionSchema),
            notificationPaymentFailed: v.array(ACLActionSchema),
            notificationSpendCap: v.array(ACLActionSchema),
            notificationUsageAlert: v.array(ACLActionSchema),
            openTelemetryEndpoint: v.array(ACLActionSchema),
            passwordProtection: v.array(ACLActionSchema),
            paymentMethod: v.array(ACLActionSchema),
            permissions: v.array(ACLActionSchema),
            previewDeploymentSuffix: v.array(ACLActionSchema),
            proTrialOnboarding: v.array(ACLActionSchema),
            project: v.array(ACLActionSchema),
            projectDeploymentHook: v.array(ACLActionSchema),
            projectDomain: v.array(ACLActionSchema),
            projectDomainMove: v.array(ACLActionSchema),
            projectEnvVars: v.array(ACLActionSchema),
            projectEnvVarsProduction: v.array(ACLActionSchema),
            projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
            projectIntegrationConfiguration: v.array(ACLActionSchema),
            projectLink: v.array(ACLActionSchema),
            projectMember: v.array(ACLActionSchema),
            projectProductionBranch: v.array(ACLActionSchema),
            projectProtectionBypass: v.array(ACLActionSchema),
            projectTransfer: v.array(ACLActionSchema),
            rateLimit: v.array(ACLActionSchema),
            redis: v.array(ACLActionSchema),
            remoteCaching: v.array(ACLActionSchema),
            samlConfig: v.array(ACLActionSchema),
            secret: v.array(ACLActionSchema),
            sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
            sharedEnvVars: v.array(ACLActionSchema),
            sharedEnvVarsProduction: v.array(ACLActionSchema),
            spendCapConfiguration: v.array(ACLActionSchema),
            spendCapState: v.array(ACLActionSchema),
            supportCase: v.array(ACLActionSchema),
            supportCaseComment: v.array(ACLActionSchema),
            team: v.array(ACLActionSchema),
            teamAccessRequest: v.array(ACLActionSchema),
            teamFellowMembership: v.array(ACLActionSchema),
            teamInvite: v.array(ACLActionSchema),
            teamInviteCode: v.array(ACLActionSchema),
            teamJoin: v.array(ACLActionSchema),
            teamOwnMembership: v.array(ACLActionSchema),
            teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
            token: v.array(ACLActionSchema),
            usage: v.array(ACLActionSchema),
            user: v.array(ACLActionSchema),
            userConnection: v.array(ACLActionSchema),
            webAnalytics: v.array(ACLActionSchema),
            webhook: v.array(ACLActionSchema),
            'webhook-event': v.array(ACLActionSchema),
          }),
        ),
      ),
      protectionBypass: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Construct a type with a set of properties K of type T'),
        ),
      ),
      publicSource: v.optional(v.nullable(v.boolean())),
      rootDirectory: v.optional(v.nullable(v.string())),
      serverlessFunctionRegion: v.optional(v.nullable(v.string())),
      skipGitConnectDuringLink: v.optional(v.boolean()),
      sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
      ssoProtection: v.optional(
        v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
      ),
      targets: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
      ),
      transferCompletedAt: v.optional(v.number()),
      transferStartedAt: v.optional(v.number()),
      transferToAccountId: v.optional(v.string()),
      transferredFromAccountId: v.optional(v.string()),
      updatedAt: v.optional(v.number()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV9ProjectsIdOrName = os
  .route({
    method: 'DELETE',
    path: '/v9/projects/{idOrName}',
    tags: ['projects'],
    summary: 'Delete a Project',
    description:
      'Delete a specific project by passing either the project `id` or `name` in the URL.',
    successStatus: 204,
    successDescription: 'The project was successfuly removed',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV9ProjectsIdOrName = os
  .route({
    method: 'PATCH',
    path: '/v9/projects/{idOrName}',
    tags: ['projects'],
    summary: 'Update an existing project',
    description: 'Update the fields of a project using either its `name` or `id`.',
    successDescription: 'The project was succesfuly updated',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      teamId: v.optional(v.string()),
      autoExposeSystemEnvs: v.optional(v.boolean()),
      buildCommand: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      commandForIgnoringBuildStep: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
      devCommand: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      directoryListing: v.optional(v.boolean()),
      enablePreviewFeedback: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Opt-in to Preview comments on the project level'),
        ),
      ),
      framework: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'blitzjs',
              'nextjs',
              'gatsby',
              'remix',
              'astro',
              'hexo',
              'eleventy',
              'docusaurus-2',
              'docusaurus',
              'preact',
              'solidstart',
              'dojo',
              'ember',
              'vue',
              'scully',
              'ionic-angular',
              'angular',
              'polymer',
              'svelte',
              'sveltekit',
              'sveltekit-1',
              'ionic-react',
              'create-react-app',
              'gridsome',
              'umijs',
              'sapper',
              'saber',
              'stencil',
              'nuxtjs',
              'redwoodjs',
              'hugo',
              'jekyll',
              'brunch',
              'middleman',
              'zola',
              'hydrogen',
              'vite',
              'vitepress',
              'vuepress',
              'parcel',
              'sanity',
            ]),
          ),
          v.description(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        ),
      ),
      gitForkProtection: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
          ),
        ),
      ),
      installCommand: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
          v.description('The desired name for the project'),
          v.metadata({ examples: ['a-project-name'] }),
        ),
      ),
      nodeVersion: v.optional(v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x'])),
      outputDirectory: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        ),
      ),
      passwordProtection: v.optional(
        v.pipe(
          v.nullable(
            v.strictObject({
              deploymentType: v.pipe(
                v.picklist(['all', 'preview']),
                v.description(
                  'Specify if the password will apply to every Deployment Target or just Preview',
                ),
              ),
              password: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(72))),
                  v.description('The password that will be used to protect Project Deployments'),
                ),
              ),
            }),
          ),
          v.description('Allows to protect project deployments with a password'),
        ),
      ),
      publicSource: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Specifies whether the source code and logs of the deployments for this project should be public or not',
          ),
        ),
      ),
      rootDirectory: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
          v.description(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        ),
      ),
      serverlessFunctionRegion: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
          v.description('The region to deploy Serverless Functions in this project'),
        ),
      ),
      skipGitConnectDuringLink: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      sourceFilesOutsideRootDirectory: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if there are source files outside of the root directory'),
        ),
      ),
      ssoProtection: v.optional(
        v.pipe(
          v.nullable(
            v.strictObject({
              deploymentType: v.pipe(
                v.optional(v.picklist(['all', 'preview']), 'preview'),
                v.description(
                  'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                ),
              ),
            }),
          ),
          v.description(
            'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      accountId: v.string(),
      analytics: v.optional(
        v.object({
          canceledAt: v.nullable(v.number()),
          disabledAt: v.number(),
          enabledAt: v.number(),
          id: v.string(),
          paidAt: v.optional(v.number()),
          sampleRatePercent: v.optional(v.nullable(v.number())),
          spendLimitInDollars: v.optional(v.nullable(v.number())),
        }),
      ),
      autoExposeSystemEnvs: v.optional(v.boolean()),
      buildCommand: v.optional(v.nullable(v.string())),
      commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
      connectConfigurationId: v.optional(v.nullable(v.string())),
      createdAt: v.optional(v.number()),
      devCommand: v.optional(v.nullable(v.string())),
      directoryListing: v.boolean(),
      enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
      env: v.optional(
        v.array(
          v.object({
            configurationId: v.optional(v.nullable(v.string())),
            createdAt: v.optional(v.number()),
            createdBy: v.optional(v.nullable(v.string())),
            decrypted: v.optional(
              v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            ),
            edgeConfigId: v.optional(v.nullable(v.string())),
            edgeConfigTokenId: v.optional(v.nullable(v.string())),
            gitBranch: v.optional(v.string()),
            id: v.optional(v.string()),
            key: v.string(),
            target: v.optional(
              v.union([
                v.array(
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ),
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ]),
            ),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.optional(v.number()),
            updatedBy: v.optional(v.nullable(v.string())),
            value: v.string(),
          }),
        ),
      ),
      framework: v.optional(
        v.nullable(
          v.picklist([
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ]),
        ),
      ),
      gitForkProtection: v.optional(v.boolean()),
      hasFloatingAliases: v.optional(v.boolean()),
      id: v.string(),
      installCommand: v.optional(v.nullable(v.string())),
      lastRollbackTarget: v.optional(
        v.nullable(
          v.object({
            fromDeploymentId: v.string(),
            jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
            requestedAt: v.number(),
            toDeploymentId: v.string(),
          }),
        ),
      ),
      latestDeployments: v.optional(
        v.array(
          v.object({
            alias: v.optional(v.array(v.string())),
            aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
            aliasError: v.optional(v.nullable(v.object({ code: v.string(), message: v.string() }))),
            aliasFinal: v.optional(v.nullable(v.string())),
            automaticAliases: v.optional(v.array(v.string())),
            buildingAt: v.optional(v.number()),
            builds: v.optional(
              v.array(
                v.object({
                  dest: v.optional(v.string()),
                  src: v.optional(v.string()),
                  use: v.string(),
                }),
              ),
            ),
            checksConclusion: v.optional(
              v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
            ),
            checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
            createdAt: v.number(),
            createdIn: v.string(),
            creator: v.nullable(
              v.object({
                email: v.string(),
                githubLogin: v.optional(v.string()),
                gitlabLogin: v.optional(v.string()),
                uid: v.string(),
                username: v.string(),
              }),
            ),
            deploymentHostname: v.string(),
            forced: v.optional(v.boolean()),
            id: v.string(),
            meta: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Construct a type with a set of properties K of type T'),
              ),
            ),
            monorepoManager: v.optional(v.nullable(v.string())),
            name: v.string(),
            plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
            previewCommentsEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether or not preview comments are enabled for the deployment'),
                v.metadata({ examples: [false] }),
              ),
            ),
            private: v.boolean(),
            readyAt: v.optional(v.number()),
            readyState: v.picklist([
              'BUILDING',
              'ERROR',
              'INITIALIZING',
              'QUEUED',
              'READY',
              'CANCELED',
            ]),
            requestedAt: v.optional(v.number()),
            target: v.optional(v.nullable(v.string())),
            teamId: v.optional(v.nullable(v.string())),
            type: v.literal('LAMBDAS'),
            url: v.string(),
            userId: v.string(),
            withCache: v.optional(v.boolean()),
          }),
        ),
      ),
      link: v.optional(
        v.union([
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            org: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            repo: v.optional(v.string()),
            repoId: v.optional(v.number()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('github')),
            updatedAt: v.optional(v.number()),
          }),
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            projectId: v.optional(v.string()),
            projectName: v.optional(v.string()),
            projectNameWithNamespace: v.optional(v.string()),
            projectNamespace: v.optional(v.string()),
            projectUrl: v.optional(v.string()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('gitlab')),
            updatedAt: v.optional(v.number()),
          }),
          v.object({
            createdAt: v.optional(v.number()),
            deployHooks: v.array(
              v.object({
                createdAt: v.optional(v.number()),
                id: v.string(),
                name: v.string(),
                ref: v.string(),
                url: v.string(),
              }),
            ),
            gitCredentialId: v.optional(v.string()),
            name: v.optional(v.string()),
            owner: v.optional(v.string()),
            productionBranch: v.optional(v.string()),
            slug: v.optional(v.string()),
            sourceless: v.optional(v.boolean()),
            type: v.optional(v.literal('bitbucket')),
            updatedAt: v.optional(v.number()),
            uuid: v.optional(v.string()),
            workspaceUuid: v.optional(v.string()),
          }),
        ]),
      ),
      live: v.optional(v.boolean()),
      name: v.string(),
      nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
      outputDirectory: v.optional(v.nullable(v.string())),
      passwordProtection: v.optional(
        v.nullable(v.object({ deploymentType: v.picklist(['all', 'preview']) })),
      ),
      permissions: v.optional(
        v.partial(
          v.object({
            Monitoring: v.array(ACLActionSchema),
            aliasGlobal: v.array(ACLActionSchema),
            aliasProject: v.array(ACLActionSchema),
            aliasProtectionBypass: v.array(ACLActionSchema),
            analytics: v.array(ACLActionSchema),
            analyticsSampling: v.array(ACLActionSchema),
            analyticsUsage: v.array(ACLActionSchema),
            auditLog: v.array(ACLActionSchema),
            awsBillingIntegration: v.array(ACLActionSchema),
            billingAddress: v.array(ACLActionSchema),
            billingInformation: v.array(ACLActionSchema),
            billingInvoice: v.array(ACLActionSchema),
            billingInvoiceEmailRecipient: v.array(ACLActionSchema),
            billingInvoiceLanguage: v.array(ACLActionSchema),
            billingPlan: v.array(ACLActionSchema),
            billingPurchaseOrder: v.array(ACLActionSchema),
            billingTaxId: v.array(ACLActionSchema),
            cacheArtifact: v.array(ACLActionSchema),
            cacheArtifactUsageEvent: v.array(ACLActionSchema),
            concurrentBuilds: v.array(ACLActionSchema),
            connect: v.array(ACLActionSchema),
            connectConfiguration: v.array(ACLActionSchema),
            connectConfigurationLink: v.array(ACLActionSchema),
            deployment: v.array(ACLActionSchema),
            deploymentCheck: v.array(ACLActionSchema),
            deploymentCheckPreview: v.array(ACLActionSchema),
            deploymentPreview: v.array(ACLActionSchema),
            deploymentPrivate: v.array(ACLActionSchema),
            deploymentProductionGit: v.array(ACLActionSchema),
            deploymentRollback: v.array(ACLActionSchema),
            domain: v.array(ACLActionSchema),
            domainAcceptDelegation: v.array(ACLActionSchema),
            domainAuthCodes: v.array(ACLActionSchema),
            domainCertificate: v.array(ACLActionSchema),
            domainCheckConfig: v.array(ACLActionSchema),
            domainMove: v.array(ACLActionSchema),
            domainPurchase: v.array(ACLActionSchema),
            domainRecord: v.array(ACLActionSchema),
            domainTransferIn: v.array(ACLActionSchema),
            edgeConfig: v.array(ACLActionSchema),
            edgeConfigItem: v.array(ACLActionSchema),
            edgeConfigToken: v.array(ACLActionSchema),
            endpointVerification: v.array(ACLActionSchema),
            event: v.array(ACLActionSchema),
            fileUpload: v.array(ACLActionSchema),
            gitRepository: v.array(ACLActionSchema),
            integration: v.array(ACLActionSchema),
            integrationConfiguration: v.array(ACLActionSchema),
            integrationConfigurationProjects: v.array(ACLActionSchema),
            integrationConfigurationTransfer: v.array(ACLActionSchema),
            integrationVercelConfigurationOverride: v.array(ACLActionSchema),
            job: v.array(ACLActionSchema),
            logDrain: v.array(ACLActionSchema),
            monitoringChart: v.array(ACLActionSchema),
            monitoringQuery: v.array(ACLActionSchema),
            notificationDomainConfiguration: v.array(ACLActionSchema),
            notificationDomainExpire: v.array(ACLActionSchema),
            notificationDomainMoved: v.array(ACLActionSchema),
            notificationDomainPurchase: v.array(ACLActionSchema),
            notificationDomainRenewal: v.array(ACLActionSchema),
            notificationDomainTransfer: v.array(ACLActionSchema),
            notificationDomainUnverified: v.array(ACLActionSchema),
            notificationPaymentFailed: v.array(ACLActionSchema),
            notificationSpendCap: v.array(ACLActionSchema),
            notificationUsageAlert: v.array(ACLActionSchema),
            openTelemetryEndpoint: v.array(ACLActionSchema),
            passwordProtection: v.array(ACLActionSchema),
            paymentMethod: v.array(ACLActionSchema),
            permissions: v.array(ACLActionSchema),
            previewDeploymentSuffix: v.array(ACLActionSchema),
            proTrialOnboarding: v.array(ACLActionSchema),
            project: v.array(ACLActionSchema),
            projectDeploymentHook: v.array(ACLActionSchema),
            projectDomain: v.array(ACLActionSchema),
            projectDomainMove: v.array(ACLActionSchema),
            projectEnvVars: v.array(ACLActionSchema),
            projectEnvVarsProduction: v.array(ACLActionSchema),
            projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
            projectIntegrationConfiguration: v.array(ACLActionSchema),
            projectLink: v.array(ACLActionSchema),
            projectMember: v.array(ACLActionSchema),
            projectProductionBranch: v.array(ACLActionSchema),
            projectProtectionBypass: v.array(ACLActionSchema),
            projectTransfer: v.array(ACLActionSchema),
            rateLimit: v.array(ACLActionSchema),
            redis: v.array(ACLActionSchema),
            remoteCaching: v.array(ACLActionSchema),
            samlConfig: v.array(ACLActionSchema),
            secret: v.array(ACLActionSchema),
            sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
            sharedEnvVars: v.array(ACLActionSchema),
            sharedEnvVarsProduction: v.array(ACLActionSchema),
            spendCapConfiguration: v.array(ACLActionSchema),
            spendCapState: v.array(ACLActionSchema),
            supportCase: v.array(ACLActionSchema),
            supportCaseComment: v.array(ACLActionSchema),
            team: v.array(ACLActionSchema),
            teamAccessRequest: v.array(ACLActionSchema),
            teamFellowMembership: v.array(ACLActionSchema),
            teamInvite: v.array(ACLActionSchema),
            teamInviteCode: v.array(ACLActionSchema),
            teamJoin: v.array(ACLActionSchema),
            teamOwnMembership: v.array(ACLActionSchema),
            teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
            token: v.array(ACLActionSchema),
            usage: v.array(ACLActionSchema),
            user: v.array(ACLActionSchema),
            userConnection: v.array(ACLActionSchema),
            webAnalytics: v.array(ACLActionSchema),
            webhook: v.array(ACLActionSchema),
            'webhook-event': v.array(ACLActionSchema),
          }),
        ),
      ),
      protectionBypass: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Construct a type with a set of properties K of type T'),
        ),
      ),
      publicSource: v.optional(v.nullable(v.boolean())),
      rootDirectory: v.optional(v.nullable(v.string())),
      serverlessFunctionRegion: v.optional(v.nullable(v.string())),
      skipGitConnectDuringLink: v.optional(v.boolean()),
      sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
      ssoProtection: v.optional(
        v.nullable(v.object({ deploymentType: v.picklist(['all', 'preview']) })),
      ),
      targets: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
      ),
      transferCompletedAt: v.optional(v.number()),
      transferStartedAt: v.optional(v.number()),
      transferToAccountId: v.optional(v.string()),
      transferredFromAccountId: v.optional(v.string()),
      updatedAt: v.optional(v.number()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV9ProjectsIdOrNameDomains = os
  .route({
    method: 'GET',
    path: '/v9/projects/{idOrName}/domains',
    tags: ['projects'],
    summary: 'Retrieve project domains by project by id or name',
    description:
      'Retrieve the domains associated with a given project by passing either the project `id` or `name` in the URL.',
    successDescription: 'Successful response retrieving a list of domains',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.union([
          v.string(),
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ]),
        v.description('The unique project identifier or the project name'),
      ),
      production: v.optional(
        v.pipe(
          v.optional(v.picklist(['true', 'false']), 'false'),
          v.description('Filters only production domains when set to `true`.'),
        ),
      ),
      gitBranch: v.optional(
        v.pipe(v.string(), v.description('Filters domains based on specific branch.')),
      ),
      redirects: v.optional(
        v.pipe(
          v.optional(v.picklist(['true', 'false']), 'true'),
          v.description(
            'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
          ),
        ),
      ),
      redirect: v.optional(
        v.pipe(
          v.string(),
          v.description('Filters domains based on their redirect target.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      ),
      verified: v.optional(
        v.pipe(
          v.picklist(['true', 'false']),
          v.description('Filters domains based on their verification status.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Maximum number of domains to list from a request (max 100).'),
          v.metadata({ examples: [20] }),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Get domains created after this JavaScript timestamp.'),
          v.metadata({ examples: [1609499532000] }),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Get domains created before this JavaScript timestamp.'),
          v.metadata({ examples: [1612264332000] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
          v.description('Domains sort order by createdAt'),
        ),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      domains: v.array(
        v.object({
          apexName: v.string(),
          createdAt: v.optional(v.number()),
          gitBranch: v.optional(v.nullable(v.string())),
          name: v.string(),
          projectId: v.string(),
          redirect: v.optional(v.nullable(v.string())),
          redirectStatusCode: v.optional(
            v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
          ),
          updatedAt: v.optional(v.number()),
          verification: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    domain: v.string(),
                    reason: v.string(),
                    type: v.string(),
                    value: v.string(),
                  }),
                  v.description(
                    'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                  ),
                ),
              ),
              v.description(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            ),
          ),
          verified: v.pipe(
            v.boolean(),
            v.description(
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
            ),
          ),
        }),
      ),
      pagination: PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV9ProjectsIdOrNameDomains = os
  .route({
    method: 'POST',
    path: '/v9/projects/{idOrName}/domains',
    tags: ['projects'],
    summary: 'Add a domain to a project',
    description:
      'Add a domain to the project by passing its domain name and by specifying the project by either passing the project `id` or `name` in the URL. If the domain is not yet verified to be used on this project, the request will return `verified = false`, and the domain will need to be verified according to the `verification` challenge via `POST /projects/:idOrName/domains/:domain/verify`. If the domain already exists on the project, the request will fail with a `400` status code.',
    successDescription: 'The domain was successfully added to the project',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
      ),
      teamId: v.optional(v.string()),
      gitBranch: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
          v.description('Git branch to link the project domain'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The project domain name'),
        v.metadata({ examples: ['www.example.com'] }),
      ),
      redirect: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Target destination domain for redirect'),
          v.metadata({ examples: ['foobar.com'] }),
        ),
      ),
      redirectStatusCode: v.optional(
        v.pipe(
          v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
          v.description('Status code for domain redirect'),
          v.metadata({ examples: [307] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      apexName: v.string(),
      createdAt: v.optional(v.number()),
      gitBranch: v.optional(v.nullable(v.string())),
      name: v.string(),
      projectId: v.string(),
      redirect: v.optional(v.nullable(v.string())),
      redirectStatusCode: v.optional(
        v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
      ),
      updatedAt: v.optional(v.number()),
      verification: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                domain: v.string(),
                reason: v.string(),
                type: v.string(),
                value: v.string(),
              }),
              v.description(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            ),
          ),
          v.description(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        ),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV9ProjectsIdOrNameDomainsDomain = os
  .route({
    method: 'GET',
    path: '/v9/projects/{idOrName}/domains/{domain}',
    tags: ['projects'],
    summary: 'Get a project domain',
    description: 'Get project domain by project id/name and domain name.',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The project domain name'),
        v.metadata({ examples: ['www.example.com'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      apexName: v.string(),
      createdAt: v.optional(v.number()),
      gitBranch: v.optional(v.nullable(v.string())),
      name: v.string(),
      projectId: v.string(),
      redirect: v.optional(v.nullable(v.string())),
      redirectStatusCode: v.optional(
        v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
      ),
      updatedAt: v.optional(v.number()),
      verification: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                domain: v.string(),
                reason: v.string(),
                type: v.string(),
                value: v.string(),
              }),
              v.description(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            ),
          ),
          v.description(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        ),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV9ProjectsIdOrNameDomainsDomain = os
  .route({
    method: 'DELETE',
    path: '/v9/projects/{idOrName}/domains/{domain}',
    tags: ['projects'],
    summary: 'Remove a domain from a project',
    description:
      'Remove a domain from a project by passing the domain name and by specifying the project by either passing the project `id` or `name` in the URL.',
    successDescription: 'The domain was succesfully removed from the project',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The project domain name'),
        v.metadata({ examples: ['www.example.com'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV9ProjectsIdOrNameDomainsDomain = os
  .route({
    method: 'PATCH',
    path: '/v9/projects/{idOrName}/domains/{domain}',
    tags: ['projects'],
    summary: 'Update a project domain',
    description:
      "Update a project domain's configuration, including the name, git branch and redirect of the domain.",
    successDescription: 'The domain was updated successfuly',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The project domain name'),
        v.metadata({ examples: ['www.example.com'] }),
      ),
      teamId: v.optional(v.string()),
      gitBranch: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
          v.description('Git branch to link the project domain'),
          v.metadata({ examples: [null] }),
        ),
      ),
      redirect: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Target destination domain for redirect'),
          v.metadata({ examples: ['foobar.com'] }),
        ),
      ),
      redirectStatusCode: v.optional(
        v.pipe(
          v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
          v.description('Status code for domain redirect'),
          v.metadata({ examples: [307] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      apexName: v.string(),
      createdAt: v.optional(v.number()),
      gitBranch: v.optional(v.nullable(v.string())),
      name: v.string(),
      projectId: v.string(),
      redirect: v.optional(v.nullable(v.string())),
      redirectStatusCode: v.optional(
        v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
      ),
      updatedAt: v.optional(v.number()),
      verification: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                domain: v.string(),
                reason: v.string(),
                type: v.string(),
                value: v.string(),
              }),
              v.description(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            ),
          ),
          v.description(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        ),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV9ProjectsIdOrNameDomainsDomainVerify = os
  .route({
    method: 'POST',
    path: '/v9/projects/{idOrName}/domains/{domain}/verify',
    tags: ['projects'],
    summary: 'Verify project domain',
    description:
      "Attempts to verify a project domain with `verified = false` by checking the correctness of the project domain's `verification` challenge.",
    successDescription: 'The project domain was verified successfully\nDomain is already verified',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The domain name you want to verify'),
        v.metadata({ examples: ['example.com'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      apexName: v.string(),
      createdAt: v.optional(v.number()),
      gitBranch: v.optional(v.nullable(v.string())),
      name: v.string(),
      projectId: v.string(),
      redirect: v.optional(v.nullable(v.string())),
      redirectStatusCode: v.optional(
        v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
      ),
      updatedAt: v.optional(v.number()),
      verification: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                domain: v.string(),
                reason: v.string(),
                type: v.string(),
                value: v.string(),
              }),
              v.description(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            ),
          ),
          v.description(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        ),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV9ProjectsIdOrNameEnv = os
  .route({
    method: 'GET',
    path: '/v9/projects/{idOrName}/env',
    tags: ['projects'],
    summary: 'Retrieve the environment variables of a project by id or name',
    description:
      'Retrieve the environment variables for a given project by passing either the project `id` or `name` in the URL.',
    successDescription: 'The list of environment variables for the given project',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
      ),
      gitBranch: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(250)),
          v.description(
            'If defined, the git branch of the environment variable to filter the results',
          ),
          v.metadata({ examples: ['feature-1'] }),
        ),
      ),
      decrypt: v.optional(
        v.pipe(
          v.picklist(['true', 'false']),
          v.description('If true, the environment variable value will be decrypted'),
          v.metadata({ examples: ['true'], deprecated: true }),
        ),
      ),
      source: v.optional(
        v.pipe(
          v.string(),
          v.description('The source that is calling the endpoint.'),
          v.metadata({ examples: ['vercel-cli:pull'] }),
        ),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.union([
      v.partial(
        v.object({
          configurationId: v.nullable(v.string()),
          createdAt: v.number(),
          createdBy: v.nullable(v.string()),
          decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          edgeConfigId: v.nullable(v.string()),
          edgeConfigTokenId: v.nullable(v.string()),
          gitBranch: v.string(),
          id: v.string(),
          key: v.string(),
          system: v.boolean(),
          target: v.union([
            v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
            v.picklist(['production', 'preview', 'development', 'preview', 'development']),
          ]),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.number(),
          updatedBy: v.nullable(v.string()),
          value: v.string(),
        }),
      ),
      v.object({
        envs: v.array(
          v.partial(
            v.object({
              configurationId: v.nullable(v.string()),
              createdAt: v.number(),
              createdBy: v.nullable(v.string()),
              decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              edgeConfigId: v.nullable(v.string()),
              edgeConfigTokenId: v.nullable(v.string()),
              gitBranch: v.string(),
              id: v.string(),
              key: v.string(),
              system: v.boolean(),
              target: v.union([
                v.array(
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ),
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ]),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.number(),
              updatedBy: v.nullable(v.string()),
              value: v.string(),
            }),
          ),
        ),
        pagination: PaginationSchema,
      }),
      v.pipe(
        v.object({
          envs: v.array(
            v.partial(
              v.object({
                configurationId: v.nullable(v.string()),
                createdAt: v.number(),
                createdBy: v.nullable(v.string()),
                decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                edgeConfigId: v.nullable(v.string()),
                edgeConfigTokenId: v.nullable(v.string()),
                gitBranch: v.string(),
                id: v.string(),
                key: v.string(),
                system: v.boolean(),
                target: v.union([
                  v.array(
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ]),
                type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                updatedAt: v.number(),
                updatedBy: v.nullable(v.string()),
                value: v.string(),
              }),
            ),
          ),
        }),
        v.description('The list of environment variables for the given project'),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV9ProjectsIdOrNameEnvId = os
  .route({
    method: 'DELETE',
    path: '/v9/projects/{idOrName}/env/{id}',
    tags: ['projects'],
    summary: 'Remove an environment variable',
    description:
      'Delete a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
    successDescription: 'The environment variable was successfully removed',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique environment variable identifier'),
        v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.union([
      v.array(
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ),
      v.object({
        configurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        createdBy: v.optional(v.nullable(v.string())),
        decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
        edgeConfigId: v.optional(v.nullable(v.string())),
        edgeConfigTokenId: v.optional(v.nullable(v.string())),
        gitBranch: v.optional(v.string()),
        id: v.optional(v.string()),
        key: v.string(),
        system: v.optional(v.boolean()),
        target: v.optional(
          v.union([
            v.array(
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ),
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ]),
        ),
        type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
        updatedAt: v.optional(v.number()),
        updatedBy: v.optional(v.nullable(v.string())),
        value: v.string(),
      }),
      v.object({
        configurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        createdBy: v.optional(v.nullable(v.string())),
        decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
        edgeConfigId: v.optional(v.nullable(v.string())),
        edgeConfigTokenId: v.optional(v.nullable(v.string())),
        gitBranch: v.optional(v.string()),
        id: v.optional(v.string()),
        key: v.string(),
        target: v.optional(
          v.union([
            v.array(
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ),
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ]),
        ),
        type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
        updatedAt: v.optional(v.number()),
        updatedBy: v.optional(v.nullable(v.string())),
        value: v.string(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV9ProjectsIdOrNameEnvId = os
  .route({
    method: 'PATCH',
    path: '/v9/projects/{idOrName}/env/{id}',
    tags: ['projects'],
    summary: 'Edit an environment variable',
    description:
      'Edit a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
    successDescription: 'The environment variable was successfully edited',
  })
  .input(
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique environment variable identifier'),
        v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
      ),
      teamId: v.optional(v.string()),
      gitBranch: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
          v.description('The git branch of the environment variable'),
          v.metadata({ examples: ['feature-1'] }),
        ),
      ),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the environment variable'),
          v.metadata({ examples: ['GITHUB_APP_ID'] }),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.array(
            v.picklist([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          ),
          v.description('The target environment of the environment variable'),
          v.metadata({ examples: [['preview']] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
          v.description('The type of environment variable'),
          v.metadata({ examples: ['plain'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('The value of the environment variable'),
          v.metadata({ examples: ['bkWIjbnxcvo78'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      configurationId: v.optional(v.nullable(v.string())),
      createdAt: v.optional(v.number()),
      createdBy: v.optional(v.nullable(v.string())),
      decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
      edgeConfigId: v.optional(v.nullable(v.string())),
      edgeConfigTokenId: v.optional(v.nullable(v.string())),
      gitBranch: v.optional(v.string()),
      id: v.optional(v.string()),
      key: v.string(),
      target: v.optional(
        v.union([
          v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
          v.picklist(['production', 'preview', 'development', 'preview', 'development']),
        ]),
      ),
      type: v.picklist(['system', 'encrypted', 'plain', 'sensitive', 'secret']),
      updatedAt: v.optional(v.number()),
      updatedBy: v.optional(v.nullable(v.string())),
      value: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
