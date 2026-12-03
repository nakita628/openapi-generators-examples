import { os } from '@orpc/server'
import * as z from 'zod'
import {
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
  HeaderSchema,
  HeaderWithCursorSchema,
  ImageSchema,
  JobWithCursorSchema,
  OutboundIpsSchema,
  PlanSchema,
  PrivateServiceDetailsPATCHSchema,
  RegionSchema,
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

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    tags: ['Services'],
    summary: 'List services',
    description:
      'List services matching the provided filters. If no filters are provided, returns all services you have permissions to view.\n',
  })
  .input(
    z.object({
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceTypeSchema),
          ),
        )
        .exactOptional(),
      environmentId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      env: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceRuntimeSchema),
          ),
        )
        .exactOptional(),
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          ),
        )
        .exactOptional(),
      suspended: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['suspended', 'not_suspended'])),
          ),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      includePreviews: z.stringbool().default(true).exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(ServiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServices = os
  .route({
    method: 'POST',
    path: '/services',
    tags: ['Services'],
    summary: 'Create service',
    description:
      'Creates a new Render service in the specified workspace with the specified configuration.\n\n400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed\nBuild Source in a different region than the service.\n',
    successStatus: 201,
  })
  .input(ServicePOSTSchema)
  .output(ServiceAndDeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceId = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}',
    tags: ['Services'],
    summary: 'Retrieve service',
    description: 'Retrieve the service with the provided ID.\n',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}',
    tags: ['Services'],
    summary: 'Delete service',
    description: 'Delete the service with the provided ID.\n',
    successStatus: 204,
    successDescription: 'Service deleted',
  })
  .input(z.object({ serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicesServiceId = os
  .route({
    method: 'PATCH',
    path: '/services/{serviceId}',
    tags: ['Services'],
    summary: 'Update service',
    description:
      'Update the service with the provided ID.\n\n400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed\nBuild Source in a different region than the service.\n',
  })
  .input(
    z.object({
      serviceId: z.string(),
      buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
        description:
          'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      }).exactOptional(),
      autoDeploy: AutoDeploySchema.exactOptional(),
      autoDeployTrigger: ServicePOSTPropertiesAutoDeployTriggerSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdCachePurge = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/cache/purge',
    tags: ['Services'],
    summary: 'Purge Web Service Cache',
    description: 'Trigger cache purge for the web service if caching is enabled.\n',
    successStatus: 202,
    successDescription: 'Cache purge request accepted',
  })
  .input(z.object({ serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdDeploys = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/deploys',
    tags: ['Deploys'],
    summary: 'List deploys',
    description:
      'List deploys matching the provided filters. If no filters are provided, all deploys for the service are returned.\n',
  })
  .input(
    z.object({
      serviceId: z.string(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(DeployStatusSchema),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(DeployListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdDeploys = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/deploys',
    tags: ['Deploys'],
    summary: 'Trigger deploy',
    description: 'Trigger a deploy for the service with the provided ID.\n',
    successStatus: 201,
  })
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
      deployMode: DeployModeSchema.exactOptional(),
    }),
  )
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdDeploysDeployId = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/deploys/{deployId}',
    tags: ['Deploys'],
    summary: 'Retrieve deploy',
    description: 'Retrieve the details of a particular deploy for a particular service.\n',
  })
  .input(z.object({ serviceId: z.string(), deployId: z.string() }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdDeploysDeployIdCancel = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/deploys/{deployId}/cancel',
    tags: ['Deploys'],
    summary: 'Cancel deploy',
    description: 'Cancel an in-progress deploy for a service.\n\nNot supported for cron jobs.\n',
  })
  .input(z.object({ serviceId: z.string(), deployId: z.string() }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdRollback = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/rollback',
    tags: ['Deploys'],
    summary: 'Roll back deploy',
    description:
      'Trigger a rollback to a previous deploy of the specified service.\n\nTriggering a rollback with this endpoint does not disable autodeploys for the service. This means an autodeploy might restore changes you had intentionally rolled back.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n',
    successStatus: 201,
  })
  .input(
    z.object({
      serviceId: z.string(),
      deployId: z.string().meta({ description: 'The ID of the deploy to roll back to' }),
    }),
  )
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdEnvVars = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/env-vars',
    tags: ['Services'],
    summary: 'List environment variables',
    description: 'List all environment variables for the service with the provided ID.\n',
  })
  .input(
    z.object({
      serviceId: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(EnvVarWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdEnvVars = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/env-vars',
    tags: ['Services'],
    summary: 'Update environment variables',
    description:
      'Replace all environment variables for a service with the provided list of environment variables.',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(EnvVarWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdEnvVarsEnvVarKey = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/env-vars/{envVarKey}',
    tags: ['Services'],
    summary: 'Retrieve environment variable',
    description:
      'Retrieve a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
  })
  .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
  .output(EnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdEnvVarsEnvVarKey = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/env-vars/{envVarKey}',
    tags: ['Services'],
    summary: 'Add or update environment variable',
    description:
      'Add or update a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
  })
  .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
  .output(EnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceIdEnvVarsEnvVarKey = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}/env-vars/{envVarKey}',
    tags: ['Services'],
    summary: 'Delete environment variable',
    description:
      'Delete a particular environment variable from a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
    successStatus: 204,
    successDescription: 'Environment variable deleted',
  })
  .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdSecretFiles = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/secret-files',
    tags: ['Services'],
    summary: 'List secret files',
    description: 'List all secret files for the service with the provided ID.\n',
  })
  .input(
    z.object({
      serviceId: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(SecretFileWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdSecretFiles = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/secret-files',
    tags: ['Services'],
    summary: 'Update secret files',
    description:
      "Replace all secret files for a service with the provided list of secret files.\n\n**Any of the service's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n",
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(SecretFileWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdSecretFilesEnvVarKey = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/secret-files/{envVarKey}',
    tags: ['Services'],
    summary: 'Retrieve secret file',
    description:
      'Retrieve a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
  })
  .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
  .output(SecretFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdSecretFilesEnvVarKey = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/secret-files/{envVarKey}',
    tags: ['Services'],
    summary: 'Add or update secret file',
    description:
      'Add or update a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
    successStatus: 201,
  })
  .input(
    z.object({ serviceId: z.string(), envVarKey: z.string(), content: z.string().exactOptional() }),
  )
  .output(SecretFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceIdSecretFilesEnvVarKey = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}/secret-files/{envVarKey}',
    tags: ['Services'],
    summary: 'Delete secret file',
    description:
      'Delete a particular secret file from a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
    successStatus: 204,
    successDescription: 'Secret file deleted',
  })
  .input(z.object({ serviceId: z.string(), envVarKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdEvents = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/events',
    tags: ['Services'],
    summary: 'List events',
    description: 'List recent events that occurred for the service with the provided ID.',
    successDescription: 'Successful response',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(ServiceEventWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdHeaders = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/headers',
    tags: ['Services - Headers'],
    summary: 'List header rules',
    description:
      "List a particular service's response header rules that match the provided filters. If no filters are provided, all rules for the service are returned.\n",
  })
  .input(
    z.object({
      serviceId: z.string(),
      path: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      value: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(HeaderWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdHeaders = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/headers',
    tags: ['Services - Headers'],
    summary: 'Add header rule',
    description: 'Add a response header rule to the service with the provided ID.\n',
    successStatus: 201,
  })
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
      value: z.string().meta({ description: 'Header value', examples: ['public, max-age=604800'] }),
    }),
  )
  .output(z.object({ headers: HeaderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdHeaders = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/headers',
    tags: ['Services - Headers'],
    summary: 'Replace header rules',
    description:
      "Replace all header rules for a particular service with the provided list.\n\n**This deletes all existing header rules for the service that aren't included in the request.**\n",
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(HeaderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceIdHeadersHeaderId = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}/headers/{headerId}',
    tags: ['Services - Headers'],
    summary: 'Delete header rule',
    description: 'Delete a particular response header rule for a particular service.\n',
    successStatus: 204,
    successDescription: 'Header deleted',
  })
  .input(z.object({ serviceId: z.string(), headerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdRoutes = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/routes',
    tags: ['Services - Routes'],
    summary: 'List redirect/rewrite rules',
    description:
      "List a particular service's redirect/rewrite rules that match the provided filters. If no filters are provided, all rules for the service are returned.\n",
  })
  .input(
    z.object({
      serviceId: z.string(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['redirect', 'rewrite'])),
          ),
        )
        .exactOptional(),
      source: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      destination: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(RouteWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdRoutes = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/routes',
    tags: ['Services - Routes'],
    summary: 'Add redirect/rewrite rules',
    description: 'Add redirect/rewrite rules to the service with the provided ID.\n',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdRoutes = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/routes',
    tags: ['Services - Routes'],
    summary: 'Update redirect/rewrite rules',
    description:
      "Replace all redirect/rewrite rules for a particular service with the provided list.\n\n**This deletes all existing redirect/rewrite rules for the service that aren't included in the request.**\n\nRule priority is assigned according to list order (the first rule in the list has the highest priority).\n",
    successDescription: 'Updated',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(RouteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceIdRoutesRouteId = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}/routes/{routeId}',
    tags: ['Services - Routes'],
    summary: 'Delete redirect/rewrite rule',
    description: 'Delete a particular redirect/rewrite rule for a particular service.\n',
    successStatus: 204,
    successDescription: 'Route deleted',
  })
  .input(z.object({ serviceId: z.string(), routeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServicesServiceIdRoutesRouteId = os
  .route({
    method: 'PATCH',
    path: '/services/{serviceId}/routes/{routeId}',
    tags: ['Services - Routes'],
    summary: 'Update redirect/rewrite rule priority',
    description:
      "Update the priority for a particular redirect/rewrite rule.\n\nTo apply redirect/rewrite rules to an incoming request, Render starts from the rule with priority `0` and applies the first encountered rule that matches the request's path (if any).\n\nRender increments the priority of other rules by `1` as necessary to make space for the updated rule.\n",
    successDescription: 'Updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdCustomDomains = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/custom-domains',
    tags: ['Custom Domains'],
    summary: 'List custom domains',
    description:
      "List a particular service's custom domains that match the provided filters. If no filters are provided, all custom domains for the service are returned.\n",
  })
  .input(
    z.object({
      serviceId: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      domainType: z.enum(['apex', 'subdomain']).exactOptional(),
      verificationStatus: z.enum(['verified', 'unverified']).exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(CustomDomainWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdCustomDomains = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/custom-domains',
    tags: ['Custom Domains'],
    summary: 'Add custom domain',
    description: 'Add a custom domain to the service with the provided ID.\n',
    successStatus: 201,
  })
  .input(z.object({ serviceId: z.string(), name: z.string() }))
  .output(z.array(CustomDomainSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdCustomDomainsCustomDomainNameOrID = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
    tags: ['Custom Domains'],
    summary: 'Retrieve custom domain',
    description: 'Retrieve a particular custom domain for a particular service.\n',
  })
  .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
  .output(CustomDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceIdCustomDomainsCustomDomainNameOrID = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
    tags: ['Custom Domains'],
    summary: 'Delete custom domain',
    description:
      'Delete a custom domain for a service given the service id and custom domain id or name.\n',
    successStatus: 204,
    successDescription: 'Custom domain deleted',
  })
  .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}/verify',
    tags: ['Custom Domains'],
    summary: 'Verify DNS configuration',
    description: 'Verify the DNS configuration for a custom domain.\n',
    successStatus: 202,
    successDescription: 'Custom domain verification triggered',
  })
  .input(z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdSuspend = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/suspend',
    tags: ['Services'],
    summary: 'Suspend service',
    description: 'Suspend the service with the provided ID.\n',
    successStatus: 202,
    successDescription: 'Service suspended successfully',
  })
  .input(z.object({ serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdResume = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/resume',
    tags: ['Services'],
    summary: 'Resume service',
    description: "Resume the service with the provided ID (if it's currently suspended).\n",
    successStatus: 202,
    successDescription: 'Service resumed successfully',
  })
  .input(z.object({ serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdRestart = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/restart',
    tags: ['Services'],
    summary: 'Restart service',
    description: 'Restart the service with the provided ID.\n\nNot supported for cron jobs.\n',
    successDescription: 'Service restarted',
  })
  .input(z.object({ serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdScale = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/scale',
    tags: ['Services'],
    summary: 'Scale instance count',
    description:
      '[Scale](https://render.com/docs/scaling#manual-scaling) the service with the provided ID to a fixed number of instances.\n\nRender ignores this value as long as autoscaling is enabled for the service.\n',
    successStatus: 202,
    successDescription: 'Service scaled successfully',
  })
  .input(z.object({ serviceId: z.string(), numInstances: z.int().meta({ examples: [3] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesServiceIdAutoscaling = os
  .route({
    method: 'PUT',
    path: '/services/{serviceId}/autoscaling',
    tags: ['Services'],
    summary: 'Update autoscaling config',
    description:
      'Update the [autoscaling](https://render.com/docs/scaling#autoscaling) config for the service with the provided ID.\n',
    successDescription: 'Autoscaling configuration updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesServiceIdAutoscaling = os
  .route({
    method: 'DELETE',
    path: '/services/{serviceId}/autoscaling',
    tags: ['Services'],
    summary: 'Delete autoscaling config',
    description: 'Delete the autoscaling config for a service given the service id.\n',
    successStatus: 204,
    successDescription: 'Autoscaling config deleted',
  })
  .input(z.object({ serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdPreview = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/preview',
    tags: ['Services'],
    summary: 'Create service preview (image-backed)',
    description:
      "Create a preview instance for an image-backed service. The preview uses the settings of the base service (referenced by `serviceId`), except settings overridden via provided parameters.\n\nView all active previews from your service's Previews tab in the Render Dashboard.\n\nNote that you can't create previews for Git-backed services using the Render API.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdJobs = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/jobs',
    tags: ['One-Off Jobs'],
    summary: 'List jobs',
    description:
      'List jobs for the provided service that match the provided filters. If no filters are provided, all jobs for the service are returned.\n',
  })
  .input(
    z.object({
      serviceId: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
          ),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdJobs = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/jobs',
    tags: ['One-Off Jobs'],
    summary: 'Create job',
    description:
      'Create a one-off job using the provided service. For details, see [One-Off Jobs](https://render.com/docs/one-off-jobs).\n',
    successStatus: 201,
  })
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
      status: z.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdJobsJobId = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/jobs/{jobId}',
    tags: ['One-Off Jobs'],
    summary: 'Retrieve job',
    description: 'Retrieve the details of a particular one-off job for a particular service.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesServiceIdJobsJobIdCancel = os
  .route({
    method: 'POST',
    path: '/services/{serviceId}/jobs/{jobId}/cancel',
    tags: ['One-Off Jobs'],
    summary: 'Cancel running job',
    description: 'Cancel a particular one-off job for a particular service.\n',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdInstances = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/instances',
    tags: ['Services'],
    summary: 'List instances',
    description: 'List instances for the provided service.',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(ServiceInstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdOutboundIps = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/outbound-ips',
    tags: ['Services'],
    summary: 'Retrieve service outbound IPs',
    description:
      "Retrieve the IP addresses the service's outbound traffic originates from.\n\nA service uses either a dedicated IP set that applies to it, or the shared Render IPs for its region.\n",
  })
  .input(z.object({ serviceId: z.string() }))
  .output(OutboundIpsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
