import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IgnorePathSchema, IssueIdSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrg: t.procedure
    .input(
      v.pipe(
        v.object({
          groupId: v.optional(
            v.pipe(
              v.string(),
              v.description('The group ID. The `API_KEY` must have access to this group.'),
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the new organization')),
          sourceOrgId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
              name: 'new-org',
              sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgId: t.procedure.input(v.object({ orgId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgOrgIdAudit: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        page: v.optional(v.number()),
        sortOrder: v.optional(v.string()),
        filters: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description(
                  "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                ),
              ),
              event: v.pipe(
                v.picklist([
                  'api.access',
                  'org.billing.info.edit',
                  'org.billing.subscription.edit',
                  'org.cloud_config.settings.edit',
                  'org.create',
                  'org.delete',
                  'org.edit',
                  'org.ignore_policy.edit',
                  'org.integration.create',
                  'org.integration.delete',
                  'org.integration.edit',
                  'org.integration.settings.edit',
                  'org.language_settings.edit',
                  'org.license_rule.create',
                  'org.license_rule.delete',
                  'org.license_rule.edit',
                  'org.notification_settings.edit',
                  'org.policy.edit',
                  'org.project.add',
                  'org.project.attributes.edit',
                  'org.project.delete',
                  'org.project.edit',
                  'org.project.fix_pr.auto_open',
                  'org.project.fix_pr.manual_open',
                  'org.project.ignore.create',
                  'org.project.ignore.delete',
                  'org.project.ignore.edit',
                  'org.project.monitor',
                  'org.project.pr_check.edit',
                  'org.project.remove',
                  'org.project.settings.delete',
                  'org.project.settings.edit',
                  'org.project.stop_monitor',
                  'org.project.tag.add',
                  'org.project.tag.remove',
                  'org.project.test',
                  'org.request_access_settings.edit',
                  'org.sast_settings.edit',
                  'org.service_account.create',
                  'org.service_account.delete',
                  'org.service_account.edit',
                  'org.service_account.membership.upsert',
                  'org.settings.feature_flag.edit',
                  'org.target.create',
                  'org.target.delete',
                  'org.user.add',
                  'org.user.invite',
                  'org.user.invite.accept',
                  'org.user.invite.revoke',
                  'org.user.invite_link.accept',
                  'org.user.invite_link.create',
                  'org.user.invite_link.revoke',
                  'org.user.leave',
                  'org.user.provision.accept',
                  'org.user.provision.create',
                  'org.user.provision.delete',
                  'org.user.remove',
                  'org.user.role.create',
                  'org.user.role.delete',
                  'org.user.role.details.edit',
                  'org.user.role.edit',
                  'org.user.role.permissions.edit',
                  'org.webhook.add',
                  'org.webhook.delete',
                ]),
                v.description(
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              excludeEvent: v.pipe(
                v.picklist([
                  'api.access',
                  'org.billing.info.edit',
                  'org.billing.subscription.edit',
                  'org.cloud_config.settings.edit',
                  'org.create',
                  'org.delete',
                  'org.edit',
                  'org.ignore_policy.edit',
                  'org.integration.create',
                  'org.integration.delete',
                  'org.integration.edit',
                  'org.integration.settings.edit',
                  'org.language_settings.edit',
                  'org.license_rule.create',
                  'org.license_rule.delete',
                  'org.license_rule.edit',
                  'org.notification_settings.edit',
                  'org.policy.edit',
                  'org.project.add',
                  'org.project.attributes.edit',
                  'org.project.delete',
                  'org.project.edit',
                  'org.project.fix_pr.auto_open',
                  'org.project.fix_pr.manual_open',
                  'org.project.ignore.create',
                  'org.project.ignore.delete',
                  'org.project.ignore.edit',
                  'org.project.monitor',
                  'org.project.pr_check.edit',
                  'org.project.remove',
                  'org.project.settings.delete',
                  'org.project.settings.edit',
                  'org.project.stop_monitor',
                  'org.project.tag.add',
                  'org.project.tag.remove',
                  'org.project.test',
                  'org.request_access_settings.edit',
                  'org.sast_settings.edit',
                  'org.service_account.create',
                  'org.service_account.delete',
                  'org.service_account.edit',
                  'org.service_account.membership.upsert',
                  'org.settings.feature_flag.edit',
                  'org.target.create',
                  'org.target.delete',
                  'org.user.add',
                  'org.user.invite',
                  'org.user.invite.accept',
                  'org.user.invite.revoke',
                  'org.user.invite_link.accept',
                  'org.user.invite_link.create',
                  'org.user.invite_link.revoke',
                  'org.user.leave',
                  'org.user.provision.accept',
                  'org.user.provision.create',
                  'org.user.provision.delete',
                  'org.user.remove',
                  'org.user.role.create',
                  'org.user.role.delete',
                  'org.user.role.details.edit',
                  'org.user.role.edit',
                  'org.user.role.permissions.edit',
                  'org.webhook.add',
                  'org.webhook.delete',
                ]),
                v.description(
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('Will return only logs for this specific project.'),
              ),
              userId: v.pipe(
                v.string(),
                v.description(
                  "User public ID. Will fetch only audit logs originated from this user's actions.",
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdDependencies: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        sortBy: v.optional(
          v.picklist(['projects', 'dependency', 'severity', 'dependenciesWithIssues']),
          'dependency',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        page: v.optional(v.number(), 1),
        perPage: v.optional(v.number(), 20),
        filters: v.optional(
          v.partial(
            v.object({
              depStatus: v.pipe(
                v.string(),
                v.description(
                  'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                ),
              ),
              dependencies: v.pipe(
                v.any(),
                v.description(
                  'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                ),
              ),
              languages: v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
              licenses: v.pipe(
                v.any(),
                v.description('The list of license IDs to filter the results by'),
              ),
              projects: v.pipe(
                v.any(),
                v.description('The list of project IDs to filter the results by'),
              ),
              severity: v.pipe(
                v.array(v.any()),
                v.description('The severities to filter the results by'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              copyright: v.optional(
                v.pipe(v.array(v.any()), v.description('The copyright notices for the package')),
              ),
              dependenciesWithIssues: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description(
                    'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                  ),
                ),
              ),
              deprecatedVersions: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The numbers for those versions that are marked as deprecated'),
                ),
              ),
              firstPublishedDate: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The timestamp for when the specified package was first published.',
                  ),
                ),
              ),
              id: v.pipe(v.string(), v.description('The identifier of the package')),
              isDeprecated: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'True if the latest version of the package is marked as deprecated; False otherwise.',
                  ),
                ),
              ),
              issuesCritical: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The number of critical severity issues in this dependency'),
                ),
              ),
              issuesHigh: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The number of high severity issues in this dependency'),
                ),
              ),
              issuesLow: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The number of low severity issues in this dependency'),
                ),
              ),
              issuesMedium: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The number of medium severity issues in this dependency'),
                ),
              ),
              latestVersion: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The latest version available for the specified package'),
                ),
              ),
              latestVersionPublishedDate: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The timestamp for when the latest version of the specified package was published.',
                  ),
                ),
              ),
              licenses: v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.string(), v.description('The identifier of the license')),
                    license: v.pipe(v.string(), v.description('The type of the license')),
                    title: v.pipe(v.string(), v.description('The title of the license')),
                  }),
                ),
                v.description('The licenses of the dependency'),
              ),
              name: v.pipe(v.string(), v.description('The name of the package')),
              projects: v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.string(), v.description('The identifier of the project')),
                    name: v.pipe(v.string(), v.description('The name of the project')),
                  }),
                ),
                v.description('The projects which depend on the dependency'),
              ),
              type: v.pipe(v.string(), v.description('The package type of the dependency')),
              version: v.pipe(v.string(), v.description('The version of the package')),
            }),
          ),
          v.description('A list of issues'),
        ),
        total: v.optional(v.pipe(v.number(), v.description('The number of results returned'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlementEntitlementKey: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        entitlementKey: v.picklist(['licenses', 'reports', 'fullVulnDB']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlements: t.procedure.input(v.object({ orgId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgOrgIdIntegrations: t.procedure
    .input(v.object({ orgId: v.string() }))
    .output(v.partial(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrations: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        body: v.union([
          v.pipe(
            v.object({
              credentials: v.pipe(
                v.union([
                  v.partial(
                    v.object({
                      AcrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `name.azurecr.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      ArtifactoryCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `name.jfrog.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      AzureReposCredentials: v.object({ url: v.string(), username: v.string() }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      BitbucketCloudCredentials: v.object({
                        password: v.string(),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      BitbucketServerCredentials: v.object({
                        password: v.string(),
                        url: v.string(),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      DigitalOceanCrCredentials: v.object({
                        token: v.pipe(v.string(), v.description('Personal Access Token')),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      DockerHubCredentials: v.object({
                        password: v.pipe(v.string(), v.description('Access Token')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      EcrCredentials: v.object({
                        region: v.pipe(v.string(), v.description('e.g.: `eu-west-3`')),
                        roleArn: v.pipe(
                          v.string(),
                          v.description('e.g.: `arn:aws:iam::<account-id>:role/<newRole>`'),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GcrCredentials: v.object({
                        password: v.pipe(v.string(), v.description('JSON key file')),
                        registryBase: v.pipe(
                          v.string(),
                          v.description('e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`'),
                        ),
                      }),
                    }),
                  ),
                  v.partial(v.object({ GitHubCredentials: v.object({ token: v.string() }) })),
                  v.partial(
                    v.object({
                      GitHubCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `ghcr.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitHubEnterpriseCredentials: v.object({ token: v.string(), url: v.string() }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitLabCredentials: v.object({
                        token: v.string(),
                        url: v.optional(
                          v.pipe(v.string(), v.description('for self-hosted GitLab only')),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitLabCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.gitlab.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GoogleArtifactCrCredentials: v.object({
                        password: v.pipe(v.string(), v.description('JSON key file')),
                        registryBase: v.pipe(
                          v.string(),
                          v.description(
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                          ),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      HarborCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.harbor.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      NexusCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.nexus.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      QuayCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(
                          v.string(),
                          v.description('e.g.: `quay.io`, `your.quay.host`'),
                        ),
                        username: v.string(),
                      }),
                    }),
                  ),
                ]),
                v.description('credentials for given integration'),
              ),
              type: v.pipe(
                v.picklist([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ]),
                v.description('integration type'),
              ),
            }),
            v.metadata({ examples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }] }),
          ),
          v.pipe(
            v.object({
              broker: v.pipe(
                v.partial(v.object({ enabled: v.boolean() })),
                v.description('brokered integration settings'),
              ),
              type: v.pipe(
                v.picklist([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ]),
                v.description('integration type'),
              ),
            }),
            v.metadata({ examples: [{ broker: { enabled: true }, type: 'bitbucket-server' }] }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationId: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        integrationId: v.string(),
        body: v.union([
          v.pipe(
            v.object({
              broker: v.pipe(
                v.partial(v.object({ enabled: v.boolean() })),
                v.description('brokered integration settings'),
              ),
              type: v.pipe(
                v.picklist([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ]),
                v.description('integration type'),
              ),
            }),
            v.metadata({ examples: [{ broker: { enabled: true }, type: 'github' }] }),
          ),
          v.pipe(
            v.object({
              credentials: v.pipe(
                v.union([
                  v.partial(
                    v.object({
                      AcrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `name.azurecr.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      ArtifactoryCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `name.jfrog.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      AzureReposCredentials: v.object({ url: v.string(), username: v.string() }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      BitbucketCloudCredentials: v.object({
                        password: v.string(),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      BitbucketServerCredentials: v.object({
                        password: v.string(),
                        url: v.string(),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      DigitalOceanCrCredentials: v.object({
                        token: v.pipe(v.string(), v.description('Personal Access Token')),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      DockerHubCredentials: v.object({
                        password: v.pipe(v.string(), v.description('Access Token')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      EcrCredentials: v.object({
                        region: v.pipe(v.string(), v.description('e.g.: `eu-west-3`')),
                        roleArn: v.pipe(
                          v.string(),
                          v.description('e.g.: `arn:aws:iam::<account-id>:role/<newRole>`'),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GcrCredentials: v.object({
                        password: v.pipe(v.string(), v.description('JSON key file')),
                        registryBase: v.pipe(
                          v.string(),
                          v.description('e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`'),
                        ),
                      }),
                    }),
                  ),
                  v.partial(v.object({ GitHubCredentials: v.object({ token: v.string() }) })),
                  v.partial(
                    v.object({
                      GitHubCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `ghcr.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitHubEnterpriseCredentials: v.object({ token: v.string(), url: v.string() }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitLabCredentials: v.object({
                        token: v.string(),
                        url: v.optional(
                          v.pipe(v.string(), v.description('for self-hosted GitLab only')),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitLabCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.gitlab.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GoogleArtifactCrCredentials: v.object({
                        password: v.pipe(v.string(), v.description('JSON key file')),
                        registryBase: v.pipe(
                          v.string(),
                          v.description(
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                          ),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      HarborCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.harbor.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      NexusCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.nexus.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      QuayCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(
                          v.string(),
                          v.description('e.g.: `quay.io`, `your.quay.host`'),
                        ),
                        username: v.string(),
                      }),
                    }),
                  ),
                ]),
                v.description('credentials for given integration'),
              ),
              type: v.pipe(
                v.picklist([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ]),
                v.description('integration type'),
              ),
            }),
            v.metadata({ examples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }] }),
          ),
          v.pipe(
            v.object({
              broker: v.pipe(
                v.partial(v.object({ enabled: v.boolean() })),
                v.description('brokered integration settings'),
              ),
              credentials: v.pipe(
                v.union([
                  v.partial(
                    v.object({
                      AcrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `name.azurecr.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      ArtifactoryCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `name.jfrog.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      AzureReposCredentials: v.object({ url: v.string(), username: v.string() }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      BitbucketCloudCredentials: v.object({
                        password: v.string(),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      BitbucketServerCredentials: v.object({
                        password: v.string(),
                        url: v.string(),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      DigitalOceanCrCredentials: v.object({
                        token: v.pipe(v.string(), v.description('Personal Access Token')),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      DockerHubCredentials: v.object({
                        password: v.pipe(v.string(), v.description('Access Token')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      EcrCredentials: v.object({
                        region: v.pipe(v.string(), v.description('e.g.: `eu-west-3`')),
                        roleArn: v.pipe(
                          v.string(),
                          v.description('e.g.: `arn:aws:iam::<account-id>:role/<newRole>`'),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GcrCredentials: v.object({
                        password: v.pipe(v.string(), v.description('JSON key file')),
                        registryBase: v.pipe(
                          v.string(),
                          v.description('e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`'),
                        ),
                      }),
                    }),
                  ),
                  v.partial(v.object({ GitHubCredentials: v.object({ token: v.string() }) })),
                  v.partial(
                    v.object({
                      GitHubCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `ghcr.io`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitHubEnterpriseCredentials: v.object({ token: v.string(), url: v.string() }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitLabCredentials: v.object({
                        token: v.string(),
                        url: v.optional(
                          v.pipe(v.string(), v.description('for self-hosted GitLab only')),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GitLabCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.gitlab.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      GoogleArtifactCrCredentials: v.object({
                        password: v.pipe(v.string(), v.description('JSON key file')),
                        registryBase: v.pipe(
                          v.string(),
                          v.description(
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                          ),
                        ),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      HarborCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.harbor.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      NexusCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(v.string(), v.description('e.g.: `your.nexus.host`')),
                        username: v.string(),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      QuayCrCredentials: v.object({
                        password: v.string(),
                        registryBase: v.pipe(
                          v.string(),
                          v.description('e.g.: `quay.io`, `your.quay.host`'),
                        ),
                        username: v.string(),
                      }),
                    }),
                  ),
                ]),
                v.description('credentials for given integration'),
              ),
              type: v.pipe(
                v.picklist([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ]),
                v.description('integration type'),
              ),
            }),
            v.metadata({
              examples: [
                {
                  broker: { enabled: false },
                  credentials: { token: 'GITHUB_TOKEN' },
                  type: 'github',
                },
              ],
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdIntegrationsIntegrationIdAuthentication: t.procedure
    .input(v.object({ orgId: v.string(), integrationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken: t.procedure
    .input(v.object({ orgId: v.string(), integrationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken: t.procedure
    .input(v.object({ orgId: v.string(), integrationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdClone: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        integrationId: v.string(),
        destinationOrgPublicId: v.pipe(
          v.string(),
          v.description(
            'The organization public ID. The `API_KEY` must have access to this organization.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdImport: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        integrationId: v.string(),
        body: v.union([
          v.pipe(
            v.partial(
              v.object({
                exclusionGlobs: v.pipe(
                  v.string(),
                  v.description(
                    'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                  ),
                ),
                files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
                target: v.object({
                  branch: v.pipe(
                    v.string(),
                    v.description(
                      'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                    ),
                  ),
                  name: v.pipe(v.string(), v.description('name of the repo')),
                  owner: v.pipe(
                    v.string(),
                    v.description(
                      'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                    ),
                  ),
                }),
              }),
            ),
            v.metadata({
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'main', name: 'goof', owner: 'org-security' },
                },
              ],
            }),
          ),
          v.pipe(
            v.partial(
              v.object({
                exclusionGlobs: v.pipe(
                  v.string(),
                  v.description(
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                  ),
                ),
                files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
                target: v.object({
                  branch: v.pipe(v.string(), v.description('repo branch')),
                  id: v.pipe(v.number(), v.description('id of the repo')),
                }),
              }),
            ),
            v.metadata({
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'develop', id: 11 },
                },
              ],
            }),
          ),
          v.pipe(
            v.partial(
              v.object({
                exclusionGlobs: v.pipe(
                  v.string(),
                  v.description(
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                  ),
                ),
                files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
                target: v.object({
                  branch: v.optional(v.pipe(v.string(), v.description('target branch name'))),
                  name: v.optional(
                    v.pipe(v.string(), v.description('custom name for the project')),
                  ),
                  projectKey: v.pipe(v.string(), v.description('project key')),
                  repoSlug: v.pipe(v.string(), v.description('slug of the repo')),
                }),
              }),
            ),
            v.metadata({
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
                },
              ],
            }),
          ),
          v.pipe(
            v.partial(
              v.object({
                files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
                target: v.object({
                  appId: v.pipe(v.string(), v.description('ID of the app')),
                  slugId: v.pipe(v.string(), v.description('ID of the slug')),
                }),
              }),
            ),
            v.metadata({
              examples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }],
            }),
          ),
          v.pipe(
            v.partial(
              v.object({
                files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
                target: v.object({
                  functionId: v.pipe(v.string(), v.description('ID of the app')),
                }),
              }),
            ),
            v.metadata({ examples: [{ files: [{ path: '' }], target: { functionId: '' } }] }),
          ),
          v.pipe(
            v.partial(
              v.object({
                files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
                target: v.object({ appId: v.pipe(v.string(), v.description('ID of the app')) }),
              }),
            ),
            v.metadata({ examples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
          ),
          v.pipe(
            v.partial(
              v.object({
                target: v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('image name including tag prefixed by organization name'),
                  ),
                }),
              }),
            ),
            v.metadata({ examples: [{ target: { name: 'organization/repository:tag' } }] }),
          ),
          v.pipe(
            v.partial(
              v.object({
                target: v.object({
                  name: v.pipe(v.string(), v.description('image name including tag')),
                }),
              }),
            ),
            v.metadata({ examples: [{ target: { name: 'repository:tag' } }] }),
          ),
          v.pipe(
            v.partial(
              v.object({
                target: v.object({
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'image name including tag prefixed by project id or project name',
                    ),
                  ),
                }),
              }),
            ),
            v.metadata({ examples: [{ target: { name: 'project/repository:tag' } }] }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdImportJobId: t.procedure
    .input(v.object({ orgId: v.string(), integrationId: v.string(), jobId: v.string() }))
    .output(
      v.partial(
        v.object({
          created: v.pipe(
            v.string(),
            v.description(
              'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
            ),
          ),
          id: v.pipe(v.string(), v.description("A uuid representing the job's id")),
          logs: v.pipe(v.array(v.any()), v.description('all organizations imported by the job')),
          status: v.pipe(
            v.string(),
            v.description(
              'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(v.object({ orgId: v.string(), integrationId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        integrationId: v.string(),
        autoDepUpgradeEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Defines if the functionality is enabled')),
        ),
        autoDepUpgradeIgnoredDependencies: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('A list of strings defining what dependencies should be ignored'),
          ),
        ),
        autoDepUpgradeLimit: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            ),
          ),
        ),
        autoDepUpgradeMinAge: v.optional(
          v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
        ),
        autoRemediationPrs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
        ),
        dockerfileSCMEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            ),
          ),
        ),
        manualRemediationPrs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines manual remediation policies'),
          ),
        ),
        pullRequestAssignment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
        ),
        pullRequestFailOnAnyVulns: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            ),
          ),
        ),
        pullRequestFailOnlyForHighSeverity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            ),
          ),
        ),
        pullRequestTestEnabled: v.optional(
          v.pipe(v.boolean(), v.description('If opened PRs should be tested')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          autoDepUpgradeEnabled: v.pipe(
            v.boolean(),
            v.description('Defines if the functionality is enabled'),
          ),
          autoDepUpgradeIgnoredDependencies: v.pipe(
            v.array(v.any()),
            v.description('A list of strings defining what dependencies should be ignored'),
          ),
          autoDepUpgradeLimit: v.pipe(
            v.number(),
            v.description(
              'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            ),
          ),
          autoDepUpgradeMinAge: v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
          autoRemediationPrs: v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
          dockerfileSCMEnabled: v.pipe(
            v.boolean(),
            v.description(
              'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            ),
          ),
          manualRemediationPrs: v.pipe(
            v.partial(
              v.object({
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines manual remediation policies'),
          ),
          pullRequestAssignment: v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
          pullRequestFailOnAnyVulns: v.pipe(
            v.boolean(),
            v.description(
              'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            ),
          ),
          pullRequestFailOnlyForHighSeverity: v.pipe(
            v.boolean(),
            v.description(
              'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            ),
          ),
          pullRequestTestEnabled: v.pipe(
            v.boolean(),
            v.description('If opened PRs should be tested'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsType: t.procedure
    .input(v.object({ orgId: v.string(), type: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Alphanumeric UUID including - with a limit of 36 characters'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdInvite: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('The email of the user.'))),
        isAdmin: v.optional(
          v.pipe(v.boolean(), v.description('(optional) Set the role as admin.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdLicenses: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        sortBy: v.optional(
          v.picklist(['license', 'dependencies', 'projects', 'severity']),
          'license',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        filters: v.optional(
          v.partial(
            v.object({
              dependencies: v.pipe(
                v.any(),
                v.description('The list of dependency IDs to filter the results by'),
              ),
              languages: v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
              licenses: v.pipe(
                v.any(),
                v.description('The list of license IDs to filter the results by'),
              ),
              projects: v.pipe(
                v.any(),
                v.description('The list of project IDs to filter the results by'),
              ),
              severity: v.pipe(
                v.array(v.any()),
                v.description('The severities to filter the results by'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              dependencies: v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.string(), v.description('The identifier of the package')),
                    name: v.pipe(v.string(), v.description('The name of the package')),
                    packageManager: v.pipe(
                      v.string(),
                      v.description('The package manager of the dependency'),
                    ),
                    version: v.pipe(v.string(), v.description('The version of the package')),
                  }),
                ),
                v.description(
                  'The dependencies of projects in the organization which have the license',
                ),
              ),
              id: v.pipe(v.string(), v.description('The identifier of the license')),
              instructions: v.optional(
                v.pipe(v.string(), v.description('Custom instructions assigned to this license')),
              ),
              projects: v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.string(), v.description('The identifier of the project')),
                    name: v.pipe(v.string(), v.description('The name of the project')),
                  }),
                ),
                v.description('The projects which contain the license'),
              ),
              severity: v.optional(
                v.pipe(
                  v.picklist(['none', 'high', 'medium', 'low']),
                  v.description('The severity assigned to this license'),
                ),
              ),
            }),
          ),
          v.description('A list of licenses'),
        ),
        total: v.optional(v.pipe(v.number(), v.description('The number of results returned'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdMembers: t.procedure
    .input(v.object({ orgId: v.string(), includeGroupAdmins: v.optional(v.boolean(), false) }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUpdateUserId: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        userId: v.string(),
        rolePublicId: v.optional(
          v.pipe(v.string(), v.description('The new role public ID to update the user to.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUserId: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        userId: v.string(),
        role: v.optional(
          v.pipe(v.string(), v.description('The new role of the user, "admin" or "collaborator".')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdMembersUserId: t.procedure
    .input(v.object({ orgId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdNotificationSettings: t.procedure
    .input(v.object({ orgId: v.string() }))
    .output(
      v.partial(
        v.object({
          'new-issues-remediations': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
            issueSeverity: v.pipe(
              v.picklist(['all', 'high']),
              v.description(
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
            issueType: v.pipe(
              v.picklist(['all', 'vuln', 'license', 'none']),
              v.description(
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
          }),
          'project-imported': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'test-limit': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'weekly-report': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdNotificationSettings: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        'new-issues-remediations': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            issueSeverity: v.pipe(
              v.picklist(['all', 'high']),
              v.description(
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
            issueType: v.pipe(
              v.picklist(['all', 'vuln', 'license', 'none']),
              v.description(
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
          }),
        ),
        'project-imported': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
        'test-limit': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
        'weekly-report': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          'new-issues-remediations': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
            issueSeverity: v.pipe(
              v.picklist(['all', 'high']),
              v.description(
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
            issueType: v.pipe(
              v.picklist(['all', 'vuln', 'license', 'none']),
              v.description(
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
          }),
          'project-imported': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'test-limit': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'weekly-report': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectId: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .output(
      v.partial(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                criticality: v.array(v.any()),
                environment: v.array(v.any()),
                lifecycle: v.array(v.any()),
              }),
            ),
            v.description('Applied project attributes'),
          ),
          branch: v.pipe(
            v.nullable(v.string()),
            v.description('The monitored branch (if available)'),
          ),
          browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
          created: v.pipe(v.string(), v.description('The date that the project was created on')),
          hostname: v.pipe(
            v.nullable(v.string()),
            v.description('The hostname for a CLI project, null if not set'),
          ),
          id: v.pipe(v.string(), v.description('The project identifier')),
          imageBaseImage: v.pipe(
            v.string(),
            v.description('For docker projects shows the base image'),
          ),
          imageCluster: v.pipe(
            v.string(),
            v.description('For Kubernetes projects shows the origin cluster name'),
          ),
          imageId: v.pipe(
            v.string(),
            v.description('For docker projects shows the ID of the image'),
          ),
          imagePlatform: v.pipe(
            v.string(),
            v.description('For docker projects shows the platform of the image'),
          ),
          imageTag: v.pipe(
            v.string(),
            v.description('For docker projects shows the tag of the image'),
          ),
          importingUser: v.pipe(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.description('The email of the user.')),
                id: v.pipe(v.string(), v.description('The ID of the user.')),
                name: v.pipe(v.string(), v.description('The name of the user.')),
                username: v.pipe(v.string(), v.description('The username of the user.')),
              }),
            ),
            v.description('The user who imported the project'),
          ),
          isMonitored: v.pipe(
            v.boolean(),
            v.description('Describes if a project is currently monitored or it is de-activated'),
          ),
          issueCountsBySeverity: v.pipe(
            v.partial(
              v.object({
                critical: v.pipe(
                  v.number(),
                  v.description('Number of critical severity vulnerabilities'),
                ),
                high: v.pipe(v.number(), v.description('Number of high severity vulnerabilities')),
                low: v.pipe(v.number(), v.description('Number of low severity vulnerabilities')),
                medium: v.pipe(
                  v.number(),
                  v.description('Number of medium severity vulnerabilities'),
                ),
              }),
            ),
            v.description(
              'Number of known vulnerabilities in the project, not including ignored issues',
            ),
          ),
          lastTestedDate: v.pipe(
            v.string(),
            v.description('The date on which the most recent test was conducted for this project'),
          ),
          name: v.string(),
          origin: v.pipe(v.string(), v.description('The origin the project was added from')),
          owner: v.pipe(
            v.nullable(v.partial(v.object({}))),
            v.description(
              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
            ),
          ),
          readOnly: v.pipe(v.boolean(), v.description('Whether the project is read-only')),
          remediation: v.pipe(
            v.partial(
              v.object({
                patch: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                  ),
                ),
                pin: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                  ),
                ),
                upgrade: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                  ),
                ),
              }),
            ),
            v.description('Remediation data (if available)'),
          ),
          remoteRepoUrl: v.pipe(
            v.string(),
            v.description(
              'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
            ),
          ),
          tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
          targetReference: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
            ),
          ),
          testFrequency: v.pipe(
            v.string(),
            v.description(
              "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
            ),
          ),
          totalDependencies: v.pipe(
            v.number(),
            v.description('Number of dependencies of the project'),
          ),
          type: v.pipe(v.string(), v.description('The package manager of the project')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectId: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        branch: v.optional(
          v.pipe(v.string(), v.description('The branch that this project should be monitoring')),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('A user to assign as the project owner.')),
              }),
            ),
            v.description(
              'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                criticality: v.array(v.any()),
                environment: v.array(v.any()),
                lifecycle: v.array(v.any()),
              }),
            ),
            v.description('Applied project attributes'),
          ),
          branch: v.pipe(
            v.nullable(v.string()),
            v.description('The monitored branch (if available)'),
          ),
          browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
          created: v.pipe(v.string(), v.description('The date that the project was created on')),
          hostname: v.pipe(
            v.nullable(v.string()),
            v.description('The hostname for a CLI project, null if not set'),
          ),
          id: v.pipe(v.string(), v.description('The project identifier')),
          imageBaseImage: v.pipe(
            v.string(),
            v.description('For docker projects shows the base image'),
          ),
          imageCluster: v.pipe(
            v.string(),
            v.description('For Kubernetes projects shows the origin cluster name'),
          ),
          imageId: v.pipe(
            v.string(),
            v.description('For docker projects shows the ID of the image'),
          ),
          imagePlatform: v.pipe(
            v.string(),
            v.description('For docker projects shows the platform of the image'),
          ),
          imageTag: v.pipe(
            v.string(),
            v.description('For docker projects shows the tag of the image'),
          ),
          importingUser: v.pipe(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.description('The email of the user.')),
                id: v.pipe(v.string(), v.description('The ID of the user.')),
                name: v.pipe(v.string(), v.description('The name of the user.')),
                username: v.pipe(v.string(), v.description('The username of the user.')),
              }),
            ),
            v.description('The user who imported the project'),
          ),
          isMonitored: v.pipe(
            v.boolean(),
            v.description('Describes if a project is currently monitored or it is de-activated'),
          ),
          issueCountsBySeverity: v.pipe(
            v.partial(
              v.object({
                critical: v.pipe(
                  v.number(),
                  v.description('Number of critical severity vulnerabilities'),
                ),
                high: v.pipe(v.number(), v.description('Number of high severity vulnerabilities')),
                low: v.pipe(v.number(), v.description('Number of low severity vulnerabilities')),
                medium: v.pipe(
                  v.number(),
                  v.description('Number of medium severity vulnerabilities'),
                ),
              }),
            ),
            v.description(
              'Number of known vulnerabilities in the project, not including ignored issues',
            ),
          ),
          lastTestedDate: v.pipe(
            v.string(),
            v.description('The date on which the most recent test was conducted for this project'),
          ),
          name: v.string(),
          origin: v.pipe(v.string(), v.description('The origin the project was added from')),
          owner: v.pipe(
            v.nullable(v.partial(v.object({}))),
            v.description(
              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
            ),
          ),
          readOnly: v.pipe(v.boolean(), v.description('Whether the project is read-only')),
          remediation: v.pipe(
            v.partial(
              v.object({
                patch: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                  ),
                ),
                pin: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                  ),
                ),
                upgrade: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                  ),
                ),
              }),
            ),
            v.description('Remediation data (if available)'),
          ),
          remoteRepoUrl: v.pipe(
            v.string(),
            v.description(
              'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
            ),
          ),
          tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
          targetReference: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
            ),
          ),
          testFrequency: v.pipe(
            v.string(),
            v.description(
              "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
            ),
          ),
          totalDependencies: v.pipe(
            v.number(),
            v.description('Number of dependencies of the project'),
          ),
          type: v.pipe(v.string(), v.description('The package manager of the project')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectId: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdActivate: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAggregatedIssues: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        filters: v.optional(
          v.partial(
            v.object({
              exploitMaturity: v.pipe(
                v.array(v.any()),
                v.description(
                  'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
              ignored: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
              patched: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                ),
              ),
              priority: v.pipe(
                v.partial(
                  v.object({
                    score: v.pipe(
                      v.partial(v.object({ max: v.number(), min: v.number() })),
                      v.description(
                        'Include issues where the priority score is between min and max',
                      ),
                    ),
                  }),
                ),
                v.description('The priority to filter the issues by (Non-IaC projects only)'),
              ),
              severities: v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
              types: v.pipe(
                v.array(v.any()),
                v.description(
                  'The type of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
            }),
          ),
        ),
        includeDescription: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            ),
          ),
        ),
        includeIntroducedThrough: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          issues: v.pipe(
            v.array(
              v.object({
                fixInfo: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        fixedIn: v.pipe(
                          v.array(v.any()),
                          v.description(
                            'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                          ),
                        ),
                        isFixable: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                          ),
                        ),
                        isPartiallyFixable: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                          ),
                        ),
                        isPatchable: v.pipe(
                          v.boolean(),
                          v.description("Whether all the of issue's paths are patchable"),
                        ),
                        isPinnable: v.pipe(
                          v.boolean(),
                          v.description('Whether the issue can be fixed by pinning a transitive'),
                        ),
                        isUpgradable: v.pipe(
                          v.boolean(),
                          v.description("Whether all of the issue's paths are upgradable"),
                        ),
                        nearestFixedInVersion: v.pipe(
                          v.string(),
                          v.description(
                            'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
                id: v.pipe(v.string(), v.description('The identifier of the issue')),
                ignoreReasons: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The list of reasons why the issue was ignored'),
                  ),
                ),
                introducedThrough: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                    ),
                  ),
                ),
                isIgnored: v.pipe(v.boolean(), v.description('Whether the issue has been ignored')),
                isPatched: v.pipe(
                  v.boolean(),
                  v.description('Whether the issue has been patched (Non-IaC projects only)'),
                ),
                issueData: v.pipe(
                  v.strictObject({
                    CVSSv3: v.pipe(
                      v.string(),
                      v.description(
                        'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                      ),
                    ),
                    credit: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                      ),
                    ),
                    cvssScore: v.pipe(
                      v.number(),
                      v.description(
                        'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                      ),
                    ),
                    description: v.string(),
                    disclosureTime: v.pipe(
                      v.string(),
                      v.description('The date that the vulnerability was first disclosed'),
                    ),
                    exploitMaturity: v.pipe(
                      v.string(),
                      v.description('The exploit maturity of the issue'),
                    ),
                    id: v.pipe(v.string(), v.description('The identifier of the issue')),
                    identifiers: v.pipe(
                      v.partial(
                        v.object({
                          CVE: v.pipe(
                            v.array(v.any()),
                            v.description('Common Vulnerability Enumeration identifiers'),
                          ),
                          CWE: v.pipe(
                            v.array(v.any()),
                            v.description('Common Weakness Enumeration identifiers'),
                          ),
                          OSVDB: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'External identifiers assigned to the issue (Non-IaC projects only)',
                      ),
                    ),
                    isMaliciousPackage: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the issue is intentional, indicating a malicious package',
                      ),
                    ),
                    language: v.pipe(
                      v.string(),
                      v.description('The language of the issue (Non-IaC projects only)'),
                    ),
                    nearestFixedInVersion: v.pipe(
                      v.string(),
                      v.description(
                        'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                      ),
                    ),
                    originalSeverity: v.pipe(
                      v.string(),
                      v.description(
                        'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                      ),
                    ),
                    patches: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'A list of patches available for the given issue (Non-IaC projects only)',
                      ),
                    ),
                    path: v.pipe(
                      v.string(),
                      v.description(
                        'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                      ),
                    ),
                    publicationTime: v.pipe(
                      v.string(),
                      v.description(
                        'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                      ),
                    ),
                    semver: v.pipe(
                      v.partial(
                        v.object({
                          unaffected: v.pipe(
                            v.string(),
                            v.description('The ranges that are unaffected by the issue'),
                          ),
                          vulnerable: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'The ranges that are vulnerable to the issue. May be an array or a string.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                      ),
                    ),
                    severity: v.pipe(
                      v.string(),
                      v.description('The severity status of the issue, after policies are applied'),
                    ),
                    title: v.pipe(v.string(), v.description('The issue title')),
                    url: v.pipe(
                      v.string(),
                      v.description('URL to a page containing information about the issue'),
                    ),
                    violatedPolicyPublicId: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the violated policy in the issue (IaC projects only)',
                      ),
                    ),
                  }),
                  v.description('The details of the issue'),
                ),
                issueType: v.pipe(
                  v.string(),
                  v.description("type of the issue ('vuln', 'license' or 'configuration')"),
                ),
                links: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        paths: v.pipe(
                          v.string(),
                          v.description(
                            'The URL for the dependency paths that introduce this issue',
                          ),
                        ),
                      }),
                    ),
                    v.description('Onward links from this record (Non-IaC projects only)'),
                  ),
                ),
                pkgName: v.pipe(
                  v.string(),
                  v.description('The package name (Non-IaC projects only)'),
                ),
                pkgVersions: v.pipe(
                  v.array(v.string()),
                  v.description('List of affected package versions (Non-IaC projects only)'),
                ),
                priority: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        factors: v.pipe(
                          v.array(v.any()),
                          v.description(
                            'The list of factors that contributed to the priority of the issue',
                          ),
                        ),
                        score: v.pipe(v.number(), v.description('The priority score of the issue')),
                      }),
                    ),
                    v.description(
                      'Information about the priority of the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
              }),
            ),
            v.description('An array of identified issues'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAttributes: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        criticality: v.optional(v.array(v.any())),
        environment: v.optional(v.array(v.any())),
        lifecycle: v.optional(v.array(v.any())),
      }),
    )
    .output(
      v.partial(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                criticality: v.array(v.any()),
                environment: v.array(v.any()),
                lifecycle: v.array(v.any()),
              }),
            ),
            v.description('Attributes now applied to the project'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdDeactivate: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdDepGraph: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .output(
      v.object({
        depGraph: v.pipe(
          v.object({
            graph: v.pipe(
              v.object({
                nodes: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        deps: v.pipe(
                          v.array(
                            v.object({
                              nodeId: v.pipe(v.string(), v.description('The id of the node')),
                            }),
                          ),
                          v.description('A list of the direct dependencies of the package'),
                        ),
                        nodeId: v.pipe(v.string(), v.description('The internal id of the node')),
                        pkgId: v.pipe(v.string(), v.description('The id of the package')),
                      }),
                    ),
                    v.description('A list of the first-level packages'),
                  ),
                ),
                rootNodeId: v.pipe(v.string(), v.description('The internal id of the root node')),
              }),
              v.description('A directional graph of the packages in the project'),
            ),
            pkgManager: v.pipe(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the package manager')),
                repositories: v.optional(v.array(v.object({ alias: v.string() }))),
                version: v.optional(
                  v.pipe(v.string(), v.description('The version of the package manager')),
                ),
              }),
              v.description('The package manager of the project'),
            ),
            pkgs: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The internal id of the package')),
                  info: v.object({
                    name: v.pipe(v.string(), v.description('The name of the package')),
                    version: v.optional(
                      v.pipe(v.string(), v.description('The version of the package')),
                    ),
                  }),
                }),
              ),
              v.description('A list of dependencies in the project'),
            ),
            schemaVersion: v.pipe(
              v.string(),
              v.description('The scheme version of the depGraph object'),
            ),
          }),
          v.description('The dependency-graph object'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistory: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        perPage: v.optional(v.number()),
        page: v.optional(v.number()),
        filters: v.optional(
          v.partial(
            v.object({
              imageId: v.pipe(
                v.string(),
                v.description('For container projects, filter by the ID of the image'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          snapshots: v.pipe(
            v.array(
              v.object({
                created: v.pipe(v.string(), v.description('The date that the snapshot was taken')),
                id: v.pipe(v.string(), v.description('The snapshot identifier')),
                imageBaseImage: v.optional(v.string()),
                imageId: v.optional(v.string()),
                imagePlatform: v.optional(v.string()),
                imageTag: v.optional(v.string()),
                issueCounts: v.pipe(
                  v.partial(
                    v.object({
                      license: v.object({
                        critical: v.pipe(
                          v.number(),
                          v.description('Number of critical severity vulnerabilities'),
                        ),
                        high: v.pipe(
                          v.number(),
                          v.description('Number of high severity vulnerabilities'),
                        ),
                        low: v.pipe(
                          v.number(),
                          v.description('Number of low severity vulnerabilities'),
                        ),
                        medium: v.pipe(
                          v.number(),
                          v.description('Number of medium severity vulnerabilities'),
                        ),
                      }),
                      sast: v.object({
                        critical: v.pipe(
                          v.number(),
                          v.description('Number of critical severity vulnerabilities'),
                        ),
                        high: v.pipe(
                          v.number(),
                          v.description('Number of high severity vulnerabilities'),
                        ),
                        low: v.pipe(
                          v.number(),
                          v.description('Number of low severity vulnerabilities'),
                        ),
                        medium: v.pipe(
                          v.number(),
                          v.description('Number of medium severity vulnerabilities'),
                        ),
                      }),
                      vuln: v.object({
                        critical: v.pipe(
                          v.number(),
                          v.description('Number of critical severity vulnerabilities'),
                        ),
                        high: v.pipe(
                          v.number(),
                          v.description('Number of high severity vulnerabilities'),
                        ),
                        low: v.pipe(
                          v.number(),
                          v.description('Number of low severity vulnerabilities'),
                        ),
                        medium: v.pipe(
                          v.number(),
                          v.description('Number of medium severity vulnerabilities'),
                        ),
                      }),
                    }),
                  ),
                  v.description(
                    'Number of known vulnerabilities in the project, not including ignored issues',
                  ),
                ),
                method: v.optional(
                  v.pipe(
                    v.picklist(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard']),
                    v.description('The method by which this snapshot was created.'),
                  ),
                ),
                totalDependencies: v.pipe(
                  v.number(),
                  v.description('Number of dependencies of the project'),
                ),
              }),
            ),
            v.description(
              "A list of the project's snapshots, ordered according to date (latest first).",
            ),
          ),
          total: v.pipe(v.number(), v.description('The total number of results')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        snapshotId: v.string(),
        filters: v.optional(
          v.partial(
            v.object({
              exploitMaturity: v.pipe(
                v.array(v.any()),
                v.description(
                  'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
              ignored: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
              patched: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                ),
              ),
              priority: v.pipe(
                v.partial(
                  v.object({
                    score: v.pipe(
                      v.partial(v.object({ max: v.number(), min: v.number() })),
                      v.description(
                        'Include issues where the priority score is between min and max',
                      ),
                    ),
                  }),
                ),
                v.description('The priority to filter the issues by (Non-IaC projects only)'),
              ),
              severities: v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
              types: v.pipe(
                v.array(v.any()),
                v.description(
                  'The type of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
            }),
          ),
        ),
        includeDescription: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            ),
          ),
        ),
        includeIntroducedThrough: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          issues: v.pipe(
            v.array(
              v.object({
                fixInfo: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        fixedIn: v.pipe(
                          v.array(v.any()),
                          v.description(
                            'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                          ),
                        ),
                        isFixable: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                          ),
                        ),
                        isPartiallyFixable: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                          ),
                        ),
                        isPatchable: v.pipe(
                          v.boolean(),
                          v.description("Whether all the of issue's paths are patchable"),
                        ),
                        isPinnable: v.pipe(
                          v.boolean(),
                          v.description('Whether the issue can be fixed by pinning a transitive'),
                        ),
                        isUpgradable: v.pipe(
                          v.boolean(),
                          v.description("Whether all of the issue's paths are upgradable"),
                        ),
                        nearestFixedInVersion: v.pipe(
                          v.string(),
                          v.description(
                            'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
                id: v.pipe(v.string(), v.description('The identifier of the issue')),
                ignoreReasons: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The list of reasons why the issue was ignored'),
                  ),
                ),
                introducedThrough: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                    ),
                  ),
                ),
                isIgnored: v.pipe(v.boolean(), v.description('Whether the issue has been ignored')),
                isPatched: v.pipe(
                  v.boolean(),
                  v.description('Whether the issue has been patched (Non-IaC projects only)'),
                ),
                issueData: v.pipe(
                  v.strictObject({
                    CVSSv3: v.pipe(
                      v.string(),
                      v.description(
                        'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                      ),
                    ),
                    credit: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                      ),
                    ),
                    cvssScore: v.pipe(
                      v.number(),
                      v.description(
                        'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                      ),
                    ),
                    description: v.string(),
                    disclosureTime: v.pipe(
                      v.string(),
                      v.description('The date that the vulnerability was first disclosed'),
                    ),
                    exploitMaturity: v.pipe(
                      v.string(),
                      v.description('The exploit maturity of the issue'),
                    ),
                    id: v.pipe(v.string(), v.description('The identifier of the issue')),
                    identifiers: v.pipe(
                      v.partial(
                        v.object({
                          CVE: v.pipe(
                            v.array(v.any()),
                            v.description('Common Vulnerability Enumeration identifiers'),
                          ),
                          CWE: v.pipe(
                            v.array(v.any()),
                            v.description('Common Weakness Enumeration identifiers'),
                          ),
                          OSVDB: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'External identifiers assigned to the issue (Non-IaC projects only)',
                      ),
                    ),
                    isMaliciousPackage: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the issue is intentional, indicating a malicious package',
                      ),
                    ),
                    language: v.pipe(
                      v.string(),
                      v.description('The language of the issue (Non-IaC projects only)'),
                    ),
                    nearestFixedInVersion: v.pipe(
                      v.string(),
                      v.description(
                        'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                      ),
                    ),
                    originalSeverity: v.pipe(
                      v.string(),
                      v.description(
                        'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                      ),
                    ),
                    patches: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'A list of patches available for the given issue (Non-IaC projects only)',
                      ),
                    ),
                    path: v.pipe(
                      v.string(),
                      v.description(
                        'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                      ),
                    ),
                    publicationTime: v.pipe(
                      v.string(),
                      v.description(
                        'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                      ),
                    ),
                    semver: v.pipe(
                      v.partial(
                        v.object({
                          unaffected: v.pipe(
                            v.string(),
                            v.description('The ranges that are unaffected by the issue'),
                          ),
                          vulnerable: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'The ranges that are vulnerable to the issue. May be an array or a string.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                      ),
                    ),
                    severity: v.pipe(
                      v.string(),
                      v.description('The severity status of the issue, after policies are applied'),
                    ),
                    title: v.pipe(v.string(), v.description('The issue title')),
                    url: v.pipe(
                      v.string(),
                      v.description('URL to a page containing information about the issue'),
                    ),
                    violatedPolicyPublicId: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the violated policy in the issue (IaC projects only)',
                      ),
                    ),
                  }),
                  v.description('The details of the issue'),
                ),
                issueType: v.pipe(
                  v.string(),
                  v.description("type of the issue ('vuln', 'license' or 'configuration')"),
                ),
                links: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        paths: v.pipe(
                          v.string(),
                          v.description(
                            'The URL for the dependency paths that introduce this issue',
                          ),
                        ),
                      }),
                    ),
                    v.description('Onward links from this record (Non-IaC projects only)'),
                  ),
                ),
                pkgName: v.pipe(
                  v.string(),
                  v.description('The package name (Non-IaC projects only)'),
                ),
                pkgVersions: v.pipe(
                  v.array(v.string()),
                  v.description('List of affected package versions (Non-IaC projects only)'),
                ),
                priority: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        factors: v.pipe(
                          v.array(v.any()),
                          v.description(
                            'The list of factors that contributed to the priority of the issue',
                          ),
                        ),
                        score: v.pipe(v.number(), v.description('The priority score of the issue')),
                      }),
                    ),
                    v.description(
                      'Information about the priority of the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
              }),
            ),
            v.description('An array of identified issues'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        snapshotId: v.string(),
        issueId: v.string(),
        perPage: v.optional(v.number(), 100),
        page: v.optional(v.number(), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }))
    .output(IgnorePathSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }))
    .output(v.array(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        issueId: v.string(),
        disregardIfFixable: v.pipe(
          v.boolean(),
          v.description('Only ignore the issue if no upgrade or patch is available.'),
        ),
        expires: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp that the issue will no longer be ignored.'),
          ),
        ),
        ignorePath: v.optional(
          v.pipe(
            v.string(),
            v.description('The path to ignore (default is `*` which represents all paths).'),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('The reason that the issue was ignored.')),
        ),
        reasonType: v.pipe(
          v.picklist(['not-vulnerable', 'wont-fix', 'temporary-ignore']),
          v.description('The classification of the ignore.'),
        ),
      }),
    )
    .output(IgnorePathSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnores: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .output(IssueIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue: t.procedure
    .input(
      v.object({
        issueId: v.string(),
        orgId: v.string(),
        projectId: v.string(),
        fields: v.optional(
          v.partial(
            v.object({
              issuetype: v.pipe(
                v.partial(v.object({})),
                v.description(
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                ),
              ),
              project: v.pipe(
                v.partial(v.object({})),
                v.description(
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                ),
              ),
              summary: v.pipe(
                v.string(),
                v.description(
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIssueIssueIdPaths: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        issueId: v.string(),
        snapshotId: v.optional(v.string(), 'latest'),
        perPage: v.optional(v.number(), 100),
        page: v.optional(v.number(), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdJiraIssues: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdMove: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        targetOrgId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .output(
      v.partial(
        v.object({
          autoDepUpgradeEnabled: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            ),
          ),
          autoDepUpgradeIgnoredDependencies: v.pipe(
            v.array(v.any()),
            v.description(
              'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            ),
          ),
          autoDepUpgradeLimit: v.pipe(
            v.number(),
            v.description('The limit on auto dependency upgrade PRs.'),
          ),
          autoDepUpgradeMinAge: v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
          autoRemediationPrs: v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
          pullRequestAssignment: v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
          pullRequestFailOnAnyVulns: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            ),
          ),
          pullRequestFailOnlyForHighSeverity: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            ),
          ),
          pullRequestTestEnabled: v.pipe(
            v.boolean(),
            v.description('If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        autoDepUpgradeEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            ),
          ),
        ),
        autoDepUpgradeIgnoredDependencies: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            ),
          ),
        ),
        autoDepUpgradeLimit: v.optional(
          v.pipe(v.number(), v.description('The limit on auto dependency upgrade PRs.')),
        ),
        autoDepUpgradeMinAge: v.optional(
          v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
        ),
        autoRemediationPrs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
        ),
        pullRequestAssignment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
        ),
        pullRequestFailOnAnyVulns: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            ),
          ),
        ),
        pullRequestFailOnlyForHighSeverity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            ),
          ),
        ),
        pullRequestTestEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          autoDepUpgradeEnabled: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            ),
          ),
          autoDepUpgradeIgnoredDependencies: v.pipe(
            v.array(v.any()),
            v.description(
              'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            ),
          ),
          autoDepUpgradeLimit: v.pipe(
            v.number(),
            v.description('The limit on auto dependency upgrade PRs.'),
          ),
          autoDepUpgradeMinAge: v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
          autoRemediationPrs: v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
          pullRequestAssignment: v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
          pullRequestFailOnAnyVulns: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            ),
          ),
          pullRequestFailOnlyForHighSeverity: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            ),
          ),
          pullRequestTestEnabled: v.pipe(
            v.boolean(),
            v.description('If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTags: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 30 characters'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 50 characters'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          tags: v.pipe(v.array(v.any()), v.description('Tags now applied to the project')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTagsRemove: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 30 characters'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 50 characters'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          tags: v.pipe(v.array(v.any()), v.description('Tags now applied to the project')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjects: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        filters: v.optional(
          v.partial(
            v.object({
              attributes: v.pipe(
                v.partial(
                  v.object({
                    criticality: v.array(v.any()),
                    environment: v.array(v.any()),
                    lifecycle: v.array(v.any()),
                  }),
                ),
                v.description(
                  'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                ),
              ),
              isMonitored: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'If supplied, only projects that have a name that **starts with** this value will be returned',
                ),
              ),
              origin: v.pipe(
                v.string(),
                v.description(
                  'If supplied, only projects that exactly match this origin will be returned',
                ),
              ),
              tags: v.partial(
                v.object({
                  includes: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                    ),
                  ),
                }),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'If supplied, only projects that exactly match this type will be returned',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          org: v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The identifier of the org')),
              name: v.string(),
            }),
          ),
          projects: v.pipe(
            v.array(
              v.partial(
                v.object({
                  attributes: v.pipe(
                    v.partial(
                      v.object({
                        criticality: v.array(v.any()),
                        environment: v.array(v.any()),
                        lifecycle: v.array(v.any()),
                      }),
                    ),
                    v.description('Applied project attributes'),
                  ),
                  branch: v.pipe(
                    v.nullable(v.string()),
                    v.description('The monitored branch (if available)'),
                  ),
                  browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
                  created: v.pipe(
                    v.string(),
                    v.description('The date that the project was created on'),
                  ),
                  id: v.pipe(v.string(), v.description('The project identifier')),
                  imageBaseImage: v.pipe(
                    v.string(),
                    v.description('For docker projects shows the base image'),
                  ),
                  imageCluster: v.pipe(
                    v.string(),
                    v.description('For Kubernetes projects shows the origin cluster name'),
                  ),
                  imageId: v.pipe(
                    v.string(),
                    v.description('For docker projects shows the ID of the image'),
                  ),
                  imagePlatform: v.pipe(
                    v.string(),
                    v.description('For docker projects shows the platform of the image'),
                  ),
                  imageTag: v.pipe(
                    v.string(),
                    v.description('For docker projects shows the tag of the image'),
                  ),
                  importingUser: v.pipe(
                    v.partial(
                      v.object({
                        email: v.pipe(v.string(), v.description('The email of the user.')),
                        id: v.pipe(v.string(), v.description('The ID of the user.')),
                        name: v.pipe(v.string(), v.description('The name of the user.')),
                        username: v.pipe(v.string(), v.description('The username of the user.')),
                      }),
                    ),
                    v.description('The user who imported the project'),
                  ),
                  isMonitored: v.pipe(
                    v.boolean(),
                    v.description(
                      'Describes if a project is currently monitored or it is de-activated',
                    ),
                  ),
                  issueCountsBySeverity: v.pipe(
                    v.partial(
                      v.object({
                        critical: v.pipe(
                          v.number(),
                          v.description('Number of critical severity vulnerabilities'),
                        ),
                        high: v.pipe(
                          v.number(),
                          v.description('Number of high severity vulnerabilities'),
                        ),
                        low: v.pipe(
                          v.number(),
                          v.description('Number of low severity vulnerabilities'),
                        ),
                        medium: v.pipe(
                          v.number(),
                          v.description('Number of medium severity vulnerabilities'),
                        ),
                      }),
                    ),
                    v.description(
                      'Number of known vulnerabilities in the project, not including ignored issues',
                    ),
                  ),
                  lastTestedDate: v.pipe(
                    v.string(),
                    v.description(
                      'The date on which the most recent test was conducted for this project',
                    ),
                  ),
                  name: v.string(),
                  origin: v.pipe(
                    v.string(),
                    v.description('The origin the project was added from'),
                  ),
                  owner: v.pipe(
                    v.nullable(v.partial(v.object({}))),
                    v.description(
                      'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                    ),
                  ),
                  readOnly: v.pipe(v.boolean(), v.description('Whether the project is read-only')),
                  remoteRepoUrl: v.pipe(
                    v.string(),
                    v.description(
                      'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                    ),
                  ),
                  tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
                  targetReference: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                    ),
                  ),
                  testFrequency: v.pipe(
                    v.string(),
                    v.description(
                      "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                    ),
                  ),
                  totalDependencies: v.pipe(
                    v.number(),
                    v.description('Number of dependencies of the project'),
                  ),
                  type: v.pipe(v.string(), v.description('The package manager of the project')),
                }),
              ),
            ),
            v.description("A list of org's projects"),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProvision: t.procedure
    .input(v.object({ orgId: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProvision: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        email: v.pipe(v.string(), v.description('The email of the user.')),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
            ),
          ),
        ),
        rolePublicId: v.optional(
          v.pipe(v.string(), v.description('ID of the role to grant this user.')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          created: v.pipe(
            v.string(),
            v.description('Timestamp of when this provision record was created.'),
          ),
          email: v.pipe(v.string(), v.description('The email of the user.')),
          role: v.pipe(v.string(), v.description('Name of the role granted for this user.')),
          rolePublicId: v.pipe(
            v.string(),
            v.description('ID of the role to granted for this user.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProvision: t.procedure
    .input(v.object({ orgId: v.string() }))
    .output(v.partial(v.object({ ok: v.pipe(v.boolean(), v.description('Deletion succeeded.')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdSettings: t.procedure
    .input(v.object({ orgId: v.string() }))
    .output(
      v.partial(
        v.object({
          requestAccess: v.pipe(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether requesting access to the organization is enabled.'),
              ),
            }),
            v.description(
              'Will only be returned if `API_KEY` has read access to request access settings.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdSettings: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        requestAccess: v.optional(
          v.pipe(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether requesting access to the organization is enabled.'),
              ),
            }),
            v.description(
              'Can only be updated if `API_KEY` has edit access to request access settings.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          requestAccess: v.pipe(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether requesting access to the organization is enabled.'),
              ),
            }),
            v.description(
              'Will only be returned if `API_KEY` has read access to request access settings.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooks: t.procedure.input(v.object({ orgId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgOrgIdWebhooks: t.procedure
    .input(
      v.object({
        orgId: v.string(),
        secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooksWebhookId: t.procedure
    .input(v.object({ orgId: v.string(), webhookId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdWebhooksWebhookId: t.procedure
    .input(v.object({ orgId: v.string(), webhookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdWebhooksWebhookIdPing: t.procedure
    .input(v.object({ orgId: v.string(), webhookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
