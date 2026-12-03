import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ServiceTypeSchema),
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      env: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ServiceRuntimeSchema),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegionSchema),
        ),
      ),
      suspended: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['suspended', 'not_suspended'])),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      includePreviews: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      buildSourceId: v.optional(
        v.pipe(
          Paths1buildSources1BuildSourceIdParameters0Schema,
          v.description(
            'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
          ),
        ),
      ),
      autoDeploy: v.optional(AutoDeploySchema),
      autoDeployTrigger: v.optional(ServicePOSTPropertiesAutoDeployTriggerSchema),
      repo: v.optional(v.string()),
      branch: v.optional(v.string()),
      image: v.optional(ImageSchema),
      name: v.optional(v.string()),
      buildFilter: v.optional(BuildFilterSchema),
      rootDir: v.optional(v.string()),
      serviceDetails: v.optional(
        v.union([
          StaticSiteDetailsPATCHSchema,
          WebServiceDetailsPATCHSchema,
          PrivateServiceDetailsPATCHSchema,
          BackgroundWorkerDetailsPATCHSchema,
          CronJobDetailsPATCHSchema,
        ]),
      ),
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
  .input(v.object({ serviceId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DeployStatusSchema),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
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
    v.object({
      serviceId: v.string(),
      buildId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
          ),
        ),
      ),
      clearCache: v.optional(
        v.pipe(
          v.optional(v.picklist(['clear', 'do_not_clear']), 'do_not_clear'),
          v.description(
            "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
          ),
        ),
      ),
      commitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
          ),
        ),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
          ),
        ),
      ),
      deployMode: v.optional(DeployModeSchema),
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
  .input(v.object({ serviceId: v.string(), deployId: v.string() }))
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
  .input(v.object({ serviceId: v.string(), deployId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      deployId: v.pipe(v.string(), v.description('The ID of the deploy to roll back to')),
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
    v.object({
      serviceId: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(EnvVarWithCursorSchema))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(EnvVarWithCursorSchema))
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
  .input(v.object({ serviceId: v.string(), envVarKey: v.string() }))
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
  .input(v.object({ serviceId: v.string(), envVarKey: v.string() }))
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
  .input(v.object({ serviceId: v.string(), envVarKey: v.string() }))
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
    v.object({
      serviceId: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(SecretFileWithCursorSchema))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(SecretFileWithCursorSchema))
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
  .input(v.object({ serviceId: v.string(), envVarKey: v.string() }))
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
    v.object({ serviceId: v.string(), envVarKey: v.string(), content: v.optional(v.string()) }),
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
  .input(v.object({ serviceId: v.string(), envVarKey: v.string() }))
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
    v.object({
      serviceId: v.string(),
      type: v.optional(
        v.union([
          v.picklist([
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
      startTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(ServiceEventWithCursorSchema))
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
    v.object({
      serviceId: v.string(),
      path: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(HeaderWithCursorSchema))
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
    v.object({
      serviceId: v.string(),
      path: v.pipe(
        v.string(),
        v.description(
          'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
        ),
        v.metadata({ examples: ['/static/*'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Header name'),
        v.metadata({ examples: ['Cache-Control'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('Header value'),
        v.metadata({ examples: ['public, max-age=604800'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ headers: HeaderSchema })))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(HeaderSchema))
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
  .input(v.object({ serviceId: v.string(), headerId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['redirect', 'rewrite'])),
        ),
      ),
      source: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      destination: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(RouteWithCursorSchema))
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
    v.object({
      serviceId: v.string(),
      type: RouteTypeSchema,
      source: v.pipe(v.string(), v.metadata({ examples: ['/:bar/foo'] })),
      destination: v.pipe(v.string(), v.metadata({ examples: ['/foo/:bar'] })),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
          ),
        ),
      ),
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(RouteSchema))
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
  .input(v.object({ serviceId: v.string(), routeId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      routeId: v.string(),
      priority: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ headers: RouteSchema })))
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
    v.object({
      serviceId: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      domainType: v.optional(v.picklist(['apex', 'subdomain'])),
      verificationStatus: v.optional(v.picklist(['verified', 'unverified'])),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(CustomDomainWithCursorSchema))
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
  .input(v.object({ serviceId: v.string(), name: v.string() }))
  .output(v.array(CustomDomainSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesServiceIdCustomDomainsCustomDomainNameOrID = os
  .route({
    method: 'GET',
    path: '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
    tags: ['Custom Domains'],
    summary: 'Retrieve custom domain',
    description: 'Retrieve a particular custom domain for a particular service.\n',
  })
  .input(v.object({ serviceId: v.string(), customDomainNameOrID: v.string() }))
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
  .input(v.object({ serviceId: v.string(), customDomainNameOrID: v.string() }))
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
  .input(v.object({ serviceId: v.string(), customDomainNameOrID: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(
    v.object({
      serviceId: v.string(),
      numInstances: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    }),
  )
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
    v.object({
      serviceId: v.string(),
      enabled: v.optional(v.boolean(), false),
      min: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum number of instances for the service'),
      ),
      max: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of instances for the service'),
      ),
      criteria: v.object({
        cpu: v.object({
          enabled: v.optional(v.boolean(), false),
          percentage: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
            ),
          ),
        }),
        memory: v.lazy(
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
  .input(v.object({ serviceId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      imagePath: v.pipe(
        v.string(),
        v.description(
          "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
        ),
        v.metadata({ examples: ['docker.io/library/nginx:latest'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
          ),
          v.metadata({ examples: ['preview'] }),
        ),
      ),
      plan: v.optional(PlanSchema),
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
    v.object({
      serviceId: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      startedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      startedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(JobWithCursorSchema))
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
    v.object({ serviceId: v.string(), startCommand: v.string(), planId: v.optional(v.string()) }),
  )
  .output(
    v.object({
      id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
      serviceId: v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx'] })),
      startCommand: v.pipe(v.string(), v.metadata({ examples: ["echo 'hello world'"] })),
      planId: v.pipe(v.string(), v.metadata({ examples: ['plan-srv-004'] })),
      status: v.optional(v.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems)),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
      startedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
        ),
      ),
      finishedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
        ),
      ),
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
    v.object({
      serviceId: v.string(),
      jobId: v.pipe(
        v.pipe(v.string(), v.regex(/^job-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
      ),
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(ServiceInstanceSchema))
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
  .input(v.object({ serviceId: v.string() }))
  .output(OutboundIpsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
