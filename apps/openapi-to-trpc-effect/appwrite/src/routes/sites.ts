import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DeploymentListSchema,
  DeploymentSchema,
  ExecutionListSchema,
  ExecutionSchema,
  FrameworkListSchema,
  SiteListSchema,
  SiteSchema,
  SpecificationListSchema,
  VariableListSchema,
  VariableSchema,
} from '../components'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.optionalKey(Schema.String),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String.annotate({
            description:
              "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Site name. Max length: 128 chars.' }),
          framework: Schema.Literals([
            'analog',
            'angular',
            'nextjs',
            'react',
            'nuxt',
            'vue',
            'sveltekit',
            'astro',
            'remix',
            'lynx',
            'flutter',
            'react-native',
            'vite',
            'other',
          ]).annotate({ description: 'Sites framework.' }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
            }),
          ),
          logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
            }),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum request time in seconds.',
            }),
          ),
          installCommand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Install Command.' }),
          ),
          buildCommand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Build Command.' }),
          ),
          outputDirectory: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output Directory for site.' }),
          ),
          buildRuntime: Schema.Literals([
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          ]).annotate({ description: 'Runtime to use during build step.' }),
          adapter: Schema.optionalKey(
            Schema.Literals(['static', 'ssr']).annotate({
              description:
                'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
            }),
          ),
          installationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
            }),
          ),
          fallbackFile: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fallback file for single page application sites.',
            }),
          ),
          providerRepositoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Repository ID of the repo linked to the site.',
            }),
          ),
          providerBranch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Production branch for the repo linked to the site.',
            }),
          ),
          providerSilentMode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
            }),
          ),
          providerRootDirectory: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to site code in the linked repo.' }),
          ),
          specification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Framework specification for the site and builds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesFrameworks: t.procedure
    .output(Schema.toStandardSchemaV1(FrameworkListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSpecifications: t.procedure
    .output(Schema.toStandardSchemaV1(SpecificationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          name: Schema.String.annotate({ description: 'Site name. Max length: 128 chars.' }),
          framework: Schema.Literals([
            'analog',
            'angular',
            'nextjs',
            'react',
            'nuxt',
            'vue',
            'sveltekit',
            'astro',
            'remix',
            'lynx',
            'flutter',
            'react-native',
            'vite',
            'other',
          ]).annotate({ description: 'Sites framework.' }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
            }),
          ),
          logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
            }),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum request time in seconds.',
            }),
          ),
          installCommand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Install Command.' }),
          ),
          buildCommand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Build Command.' }),
          ),
          outputDirectory: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output Directory for site.' }),
          ),
          buildRuntime: Schema.optionalKey(
            Schema.Literals([
              'node-14.5',
              'node-16.0',
              'node-18.0',
              'node-19.0',
              'node-20.0',
              'node-21.0',
              'node-22',
              'php-8.0',
              'php-8.1',
              'php-8.2',
              'php-8.3',
              'ruby-3.0',
              'ruby-3.1',
              'ruby-3.2',
              'ruby-3.3',
              'python-3.8',
              'python-3.9',
              'python-3.10',
              'python-3.11',
              'python-3.12',
              'python-ml-3.11',
              'python-ml-3.12',
              'deno-1.21',
              'deno-1.24',
              'deno-1.35',
              'deno-1.40',
              'deno-1.46',
              'deno-2.0',
              'dart-2.15',
              'dart-2.16',
              'dart-2.17',
              'dart-2.18',
              'dart-2.19',
              'dart-3.0',
              'dart-3.1',
              'dart-3.3',
              'dart-3.5',
              'dart-3.8',
              'dotnet-6.0',
              'dotnet-7.0',
              'dotnet-8.0',
              'java-8.0',
              'java-11.0',
              'java-17.0',
              'java-18.0',
              'java-21.0',
              'java-22',
              'swift-5.5',
              'swift-5.8',
              'swift-5.9',
              'swift-5.10',
              'kotlin-1.6',
              'kotlin-1.8',
              'kotlin-1.9',
              'kotlin-2.0',
              'cpp-17',
              'cpp-20',
              'bun-1.0',
              'bun-1.1',
              'go-1.23',
              'static-1',
              'flutter-3.24',
              'flutter-3.27',
              'flutter-3.29',
              'flutter-3.32',
            ]).annotate({ description: 'Runtime to use during build step.' }),
          ),
          adapter: Schema.optionalKey(
            Schema.Literals(['static', 'ssr']).annotate({
              description:
                'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
            }),
          ),
          fallbackFile: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fallback file for single page application sites.',
            }),
          ),
          installationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
            }),
          ),
          providerRepositoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Repository ID of the repo linked to the site.',
            }),
          ),
          providerBranch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Production branch for the repo linked to the site.',
            }),
          ),
          providerSilentMode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
            }),
          ),
          providerRootDirectory: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to site code in the linked repo.' }),
          ),
          specification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Framework specification for the site and builds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploymentsDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploymentsTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          repository: Schema.String.annotate({ description: 'Repository name of the template.' }),
          owner: Schema.String.annotate({ description: 'The name of the owner of the template.' }),
          rootDirectory: Schema.String.annotate({
            description: 'Path to site code in the template repo.',
          }),
          version: Schema.String.annotate({
            description: 'Version (tag) for the repo linked to the site template.',
          }),
          activate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically activate the deployment when it is finished building.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploymentsVcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          type: Schema.Literals(['branch', 'commit', 'tag']).annotate({
            description: 'Type of reference passed. Allowed values are: branch, commit',
          }),
          reference: Schema.String.annotate({
            description:
              'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          }),
          activate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically activate the deployment when it is finished building.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploymentsDeploymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDeploymentsDeploymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploymentsDeploymentIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          deploymentId: Schema.String,
          type: Schema.Literals(['source', 'output']).pipe(
            Schema.withDecodingDefault(Effect.succeed('source')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdDeploymentsDeploymentIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, queries: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecutionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdLogsLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String, logId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ExecutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdLogsLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String, logId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VariableListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
          value: Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
          secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdVariablesVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, variableId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdVariablesVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          variableId: Schema.String,
          key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
          ),
          secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdVariablesVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, variableId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
