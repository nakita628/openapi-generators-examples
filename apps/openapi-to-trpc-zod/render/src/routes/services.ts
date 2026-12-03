import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddUpdateEnvVarInputSchema,
  AutoDeploySchema,
  BackgroundWorkerDetailsPATCHSchema,
  BuildFilterSchema,
  CronJobDetailsPATCHSchema,
  CustomDomainSchema,
  CustomDomainWithCursorSchema,
  DeployListSchema,
  DeployModeSchema,
  DeploySchema,
  DeployStatusSchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  HeaderInputSchema,
  HeaderSchema,
  HeaderWithCursorSchema,
  ImageSchema,
  JobWithCursorSchema,
  OutboundIpsSchema,
  PlanSchema,
  PrivateServiceDetailsPATCHSchema,
  RegionSchema,
  RoutePutSchema,
  RouteSchema,
  RouteTypeSchema,
  RouteWithCursorSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
  ServiceAndDeploySchema,
  ServiceEventWithCursorSchema,
  ServiceInstanceSchema,
  ServiceListSchema,
  ServicePOSTSchema,
  ServiceRuntimeSchema,
  ServiceSchema,
  ServiceTypeSchema,
  StaticSiteDetailsPATCHSchema,
  WebServiceDetailsPATCHSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      z.object({
        name: z.array(z.string()).exactOptional(),
        type: z.array(ServiceTypeSchema).exactOptional(),
        environmentId: z.array(z.string()).exactOptional(),
        env: z.array(ServiceRuntimeSchema).exactOptional(),
        region: z.array(RegionSchema).exactOptional(),
        suspended: z.array(z.enum(['suspended', 'not_suspended'])).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
        includePreviews: z.boolean().default(true).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServices: t.procedure
    .input(ServicePOSTSchema)
    .output(ServiceAndDeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceId: t.procedure.input(z.object({ serviceId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchServicesServiceId: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
          description:
            'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
        }).exactOptional(),
        autoDeploy: AutoDeploySchema.exactOptional(),
        autoDeployTrigger: z.unknown().exactOptional(),
        repo: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        image: ImageSchema.exactOptional(),
        name: z.string().exactOptional(),
        buildFilter: BuildFilterSchema.exactOptional(),
        rootDir: z.string().exactOptional(),
        serviceDetails: z
          .xor([
            StaticSiteDetailsPATCHSchema,
            WebServiceDetailsPATCHSchema,
            PrivateServiceDetailsPATCHSchema,
            BackgroundWorkerDetailsPATCHSchema,
            CronJobDetailsPATCHSchema,
          ])
          .exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdCachePurge: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdDeploys: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        status: z.array(DeployStatusSchema).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(DeployListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdDeploys: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        buildId: z
          .string()
          .meta({
            description:
              'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
          })
          .exactOptional(),
        clearCache: z
          .enum(['clear', 'do_not_clear'])
          .default('do_not_clear')
          .meta({
            description:
              "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
          })
          .exactOptional(),
        commitId: z
          .string()
          .meta({
            description:
              "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
          })
          .exactOptional(),
        imageUrl: z
          .string()
          .meta({
            description:
              'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
          })
          .exactOptional(),
        deployMode: DeployModeSchema.meta({
          description:
            'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
        }).exactOptional(),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdDeploysDeployId: t.procedure
    .input(z.object({ serviceId: z.string(), deployId: z.string() }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdDeploysDeployIdCancel: t.procedure
    .input(z.object({ serviceId: z.string(), deployId: z.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdRollback: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        deployId: z.string().meta({ description: 'The ID of the deploy to roll back to' }),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdEnvVars: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvVarWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdEnvVars: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        body: z.array(
          z.xor([
            z.object({ key: z.string(), value: z.string() }),
            z.object({
              key: z.string(),
              generateValue: z
                .boolean()
                .meta({
                  description:
                    'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
                }),
            }),
          ]),
        ),
      }),
    )
    .output(z.array(EnvVarWithCursorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdEnvVarsEnvVarKey: t.procedure
    .input(
      z.object({ serviceId: z.string(), envVarKey: z.string(), body: AddUpdateEnvVarInputSchema }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdSecretFiles: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(SecretFileWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdSecretFiles: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        body: z.array(z.object({ name: z.string(), content: z.string() })),
      }),
    )
    .output(z.array(SecretFileWithCursorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
    .output(SecretFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdSecretFilesEnvVarKey: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        envVarKey: z.string(),
        content: z.string().exactOptional(),
      }),
    )
    .output(SecretFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdEvents: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        type: z
          .union([
            z.enum([
              'artifact_fetch_failed',
              'artifact_source_changed',
              'autoscaling_config_changed',
              'autoscaling_ended',
              'autoscaling_started',
              'branch_deleted',
              'build_ended',
              'build_started',
              'commit_ignored',
              'cron_job_run_ended',
              'cron_job_run_started',
              'deploy_ended',
              'deploy_started',
              'disk_created',
              'disk_updated',
              'disk_deleted',
              'disk_snapshot_restored',
              'service_disk_usage_high',
              'service_disk_usage_recovered',
              'image_pull_failed',
              'initial_deploy_hook_ended',
              'initial_deploy_hook_started',
              'instance_count_changed',
              'job_run_ended',
              'maintenance_mode_enabled',
              'maintenance_mode_uri_updated',
              'maintenance_ended',
              'maintenance_started',
              'pipeline_minutes_exhausted',
              'plan_changed',
              'pre_deploy_ended',
              'pre_deploy_started',
              'server_available',
              'server_failed',
              'server_hardware_failure',
              'server_restarted',
              'service_resumed',
              'service_suspended',
              'suspender_added',
              'suspender_removed',
              'zero_downtime_redeploy_ended',
              'zero_downtime_redeploy_started',
              'auto_deploy_disabled',
              'auto_deploy_enabled',
            ]),
          ])
          .exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(ServiceEventWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdHeaders: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        path: z.array(z.string()).exactOptional(),
        name: z.array(z.string()).exactOptional(),
        value: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(HeaderWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdHeaders: t.procedure
    .input(z.object({ serviceId: z.string(), body: z.array(HeaderInputSchema) }))
    .output(z.array(HeaderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdHeaders: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
            examples: ['/static/*'],
          }),
        name: z.string().meta({ description: 'Header name', examples: ['Cache-Control'] }),
        value: z
          .string()
          .meta({ description: 'Header value', examples: ['public, max-age=604800'] }),
      }),
    )
    .output(z.object({ headers: HeaderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdHeadersHeaderId: t.procedure
    .input(z.object({ serviceId: z.string(), headerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdRoutes: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        type: z.array(z.enum(['redirect', 'rewrite'])).exactOptional(),
        source: z.array(z.string()).exactOptional(),
        destination: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(RouteWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdRoutes: t.procedure
    .input(z.object({ serviceId: z.string(), body: z.array(RoutePutSchema) }))
    .output(z.array(RouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdRoutes: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        type: RouteTypeSchema,
        source: z.string().meta({ examples: ['/:bar/foo'] }),
        destination: z.string().meta({ examples: ['/foo/:bar'] }),
        priority: z
          .int()
          .meta({
            description:
              'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
          })
          .exactOptional(),
      }),
    )
    .output(RouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdRoutesRouteId: t.procedure
    .input(z.object({ serviceId: z.string(), routeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicesServiceIdRoutesRouteId: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        routeId: z.string(),
        priority: z
          .int()
          .meta({
            description:
              'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
          }),
      }),
    )
    .output(z.object({ headers: RouteSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdCustomDomains: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        name: z.array(z.string()).exactOptional(),
        domainType: z.enum(['apex', 'subdomain']).exactOptional(),
        verificationStatus: z.enum(['verified', 'unverified']).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(CustomDomainWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdCustomDomains: t.procedure
    .input(z.object({ serviceId: z.string(), name: z.string() }))
    .output(z.array(CustomDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdCustomDomainsCustomDomainNameOrID: t.procedure
    .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
    .output(CustomDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdCustomDomainsCustomDomainNameOrID: t.procedure
    .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify: t.procedure
    .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdSuspend: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdResume: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdRestart: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdScale: t.procedure
    .input(z.object({ serviceId: z.string(), numInstances: z.int().meta({ examples: [3] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdAutoscaling: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        enabled: z.boolean().default(false),
        min: z.int().meta({ description: 'The minimum number of instances for the service' }),
        max: z.int().meta({ description: 'The maximum number of instances for the service' }),
        criteria: z.object({
          cpu: z.object({
            enabled: z.boolean().default(false),
            percentage: z
              .int()
              .meta({
                description:
                  'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
              }),
          }),
          memory: z.lazy(
            () =>
              Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
          ),
        }),
      }),
    )
    .output(Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdAutoscaling: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdPreview: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        imagePath: z
          .string()
          .meta({
            description:
              "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
            examples: ['docker.io/library/nginx:latest'],
          }),
        name: z
          .string()
          .meta({
            description:
              "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
            examples: ['preview'],
          })
          .exactOptional(),
        plan: PlanSchema.exactOptional(),
      }),
    )
    .output(ServiceAndDeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdJobs: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .array(z.enum(['pending', 'running', 'succeeded', 'failed', 'canceled']))
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        startedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(JobWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdJobs: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        startCommand: z.string(),
        planId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
        serviceId: z.string().meta({ examples: ['srv-xxxxx'] }),
        startCommand: z.string().meta({ examples: ["echo 'hello world'"] }),
        planId: z.string().meta({ examples: ['plan-srv-004'] }),
        status: z
          .lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems)
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
        startedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
          .exactOptional(),
        finishedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdJobsJobId: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        jobId: z
          .string()
          .regex(/^job-[0-9a-z]{20}$/)
          .meta({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdJobsJobIdCancel: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdInstances: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(ServiceInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdOutboundIps: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(OutboundIpsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
