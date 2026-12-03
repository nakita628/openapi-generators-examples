import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          type: Schema.optionalKey(Schema.Array(ServiceTypeSchema)),
          environmentId: Schema.optionalKey(Schema.Array(Schema.String)),
          env: Schema.optionalKey(Schema.Array(ServiceRuntimeSchema)),
          region: Schema.optionalKey(Schema.Array(RegionSchema)),
          suspended: Schema.optionalKey(
            Schema.Array(Schema.Literals(['suspended', 'not_suspended'])),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          includePreviews: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServices: t.procedure
    .input(Schema.toStandardSchemaV1(ServicePOSTSchema))
    .output(Schema.toStandardSchemaV1(ServiceAndDeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          buildSourceId: Schema.optionalKey(
            Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
              description:
                'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
            }),
          ),
          autoDeploy: Schema.optionalKey(AutoDeploySchema),
          autoDeployTrigger: Schema.optionalKey(Schema.Unknown),
          repo: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          image: Schema.optionalKey(ImageSchema),
          name: Schema.optionalKey(Schema.String),
          buildFilter: Schema.optionalKey(BuildFilterSchema),
          rootDir: Schema.optionalKey(Schema.String),
          serviceDetails: Schema.optionalKey(
            Schema.Union([
              StaticSiteDetailsPATCHSchema,
              WebServiceDetailsPATCHSchema,
              PrivateServiceDetailsPATCHSchema,
              BackgroundWorkerDetailsPATCHSchema,
              CronJobDetailsPATCHSchema,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdCachePurge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdDeploys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          status: Schema.optionalKey(Schema.Array(DeployStatusSchema)),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          finishedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          finishedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeployListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdDeploys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          buildId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
            }),
          ),
          clearCache: Schema.Literals(['clear', 'do_not_clear'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('do_not_clear')))
            .annotate({
              description:
                "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
            }),
          commitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
            }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
            }),
          ),
          deployMode: Schema.optionalKey(
            DeployModeSchema.annotate({
              description:
                'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdDeploysDeployId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, deployId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdDeploysDeployIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, deployId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          deployId: Schema.String.annotate({ description: 'The ID of the deploy to roll back to' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdEnvVars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdEnvVars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          body: Schema.Array(
            Schema.Union([
              Schema.Struct({ key: Schema.String, value: Schema.String }),
              Schema.Struct({
                key: Schema.String,
                generateValue: Schema.Boolean.annotate({
                  description:
                    'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
                }),
              }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          envVarKey: Schema.String,
          body: AddUpdateEnvVarInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdSecretFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdSecretFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          body: Schema.Array(Schema.Struct({ name: Schema.String, content: Schema.String })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          envVarKey: Schema.String,
          content: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
            ]),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceEventWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          path: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          value: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HeaderWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, body: Schema.Array(HeaderInputSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HeaderSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          path: Schema.String.annotate({
            description:
              'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
            jsonSchemaExamples: ['/static/*'],
          }),
          name: Schema.String.annotate({
            description: 'Header name',
            jsonSchemaExamples: ['Cache-Control'],
          }),
          value: Schema.String.annotate({
            description: 'Header value',
            jsonSchemaExamples: ['public, max-age=604800'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ headers: Schema.optionalKey(HeaderSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdHeadersHeaderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, headerId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          type: Schema.optionalKey(Schema.Array(Schema.Literals(['redirect', 'rewrite']))),
          source: Schema.optionalKey(Schema.Array(Schema.String)),
          destination: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RouteWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, body: Schema.Array(RoutePutSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RouteSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          type: RouteTypeSchema,
          source: Schema.String.annotate({ jsonSchemaExamples: ['/:bar/foo'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['/foo/:bar'] }),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdRoutesRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, routeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicesServiceIdRoutesRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          routeId: Schema.String,
          priority: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ headers: Schema.optionalKey(RouteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdCustomDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          domainType: Schema.optionalKey(Schema.Literals(['apex', 'subdomain'])),
          verificationStatus: Schema.optionalKey(Schema.Literals(['verified', 'unverified'])),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomDomainWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdCustomDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomDomainSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdCustomDomainsCustomDomainNameOrID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, customDomainNameOrID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomDomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdCustomDomainsCustomDomainNameOrID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, customDomainNameOrID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, customDomainNameOrID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdSuspend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdRestart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          numInstances: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesServiceIdAutoscaling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The minimum number of instances for the service',
          }),
          max: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The maximum number of instances for the service',
          }),
          criteria: Schema.Struct({
            cpu: Schema.Struct({
              enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
              percentage: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
              }),
            }),
            memory: Schema.suspend(
              () =>
                Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesServiceIdAutoscaling: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          imagePath: Schema.String.annotate({
            description:
              "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
            jsonSchemaExamples: ['docker.io/library/nginx:latest'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
              jsonSchemaExamples: ['preview'],
            }),
          ),
          plan: Schema.optionalKey(PlanSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAndDeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['pending', 'running', 'succeeded', 'failed', 'canceled']),
            ),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          finishedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          finishedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JobWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          startCommand: Schema.String,
          planId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
          serviceId: Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx'] }),
          startCommand: Schema.String.annotate({ jsonSchemaExamples: ["echo 'hello world'"] }),
          planId: Schema.String.annotate({ jsonSchemaExamples: ['plan-srv-004'] }),
          status: Schema.optionalKey(
            Schema.suspend(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
          ),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'] }),
          startedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'] }),
          ),
          finishedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          jobId: Schema.String.check(Schema.isPattern(/^job-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['job-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesServiceIdJobsJobIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceInstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesServiceIdOutboundIps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OutboundIpsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
