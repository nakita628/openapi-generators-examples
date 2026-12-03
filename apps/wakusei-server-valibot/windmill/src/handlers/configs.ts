import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AutoscalingDiagnosticsSchema,
  AutoscalingEventSchema,
  ConfigSchema,
  ConfigsSchema,
  ScriptLangSchema,
} from '../components'

export const getConfigsListWorkerGroups = os
  .route({
    method: 'GET',
    path: '/configs/list_worker_groups',
    tags: ['config'],
    summary: 'list worker groups',
    successDescription: 'a list of worker group configs',
  })
  .output(v.array(v.object({ name: v.string(), config: v.any() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsGetName = os
  .route({
    method: 'GET',
    path: '/configs/get/{name}',
    tags: ['config'],
    summary: 'get config',
    successDescription: 'a config',
  })
  .input(v.object({ name: v.string() }))
  .output(ConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigsUpdateName = os
  .route({
    method: 'POST',
    path: '/configs/update/{name}',
    tags: ['config'],
    summary: 'Update config',
    successDescription: 'Update a worker group',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConfigsUpdateName = os
  .route({
    method: 'DELETE',
    path: '/configs/update/{name}',
    tags: ['config'],
    summary: 'Delete Config',
    successDescription: 'Delete config',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsList = os
  .route({
    method: 'GET',
    path: '/configs/list',
    tags: ['config'],
    summary: 'list configs',
    successDescription: 'list of configs',
  })
  .output(v.array(ConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsListAutoscalingEventsWorkerGroup = os
  .route({
    method: 'GET',
    path: '/configs/list_autoscaling_events/{worker_group}',
    tags: ['config'],
    summary: 'List autoscaling events',
    successDescription: 'List of autoscaling events',
  })
  .input(
    v.object({
      worker_group: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(AutoscalingEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsAutoscalingDiagnosticsWorkerGroup = os
  .route({
    method: 'GET',
    path: '/configs/autoscaling_diagnostics/{worker_group}',
    tags: ['config'],
    summary:
      'Get the recorded autoscaling decisions of a worker group, and whether a recording is running',
    successDescription: 'The recording state and the recorded decisions, oldest first',
  })
  .input(
    v.object({
      worker_group: v.string(),
      include_decisions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AutoscalingDiagnosticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigsAutoscalingRecordingWorkerGroup = os
  .route({
    method: 'POST',
    path: '/configs/autoscaling_recording/{worker_group}',
    tags: ['config'],
    summary: 'Start recording the autoscaling decisions of a worker group for 24 hours, or stop',
    successDescription: 'Recording started or stopped',
  })
  .input(v.object({ worker_group: v.string(), record: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigsTestAutoscalingWorkerGroup = os
  .route({
    method: 'POST',
    path: '/configs/test_autoscaling/{worker_group}',
    tags: ['config'],
    summary:
      'Run an autoscaling integration once for a worker group, without recording an autoscaling event',
    successDescription: 'The job queued for a script integration',
  })
  .input(
    v.object({
      worker_group: v.string(),
      desired_workers: v.pipe(v.number(), v.integer(), v.minValue(0)),
      integration: v.pipe(
        v.object({
          type: v.picklist(['script', 'kubernetes', 'dryrun']),
          path: v.optional(v.string()),
          tag: v.optional(v.string()),
        }),
        v.description("The integration to run, as in the worker group's autoscaling config"),
      ),
    }),
  )
  .output(v.partial(v.object({ job_id: v.nullable(v.string()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsNativeKubernetesAutoscalingHealthcheck = os
  .route({
    method: 'GET',
    path: '/configs/native_kubernetes_autoscaling_healthcheck',
    tags: ['config'],
    summary: 'Check Kubernetes autoscaling health for a worker group',
    successDescription: 'Kubernetes autoscaling is healthy',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsListAvailablePythonVersions = os
  .route({
    method: 'GET',
    path: '/configs/list_available_python_versions',
    tags: ['config'],
    summary: 'Get currently available python versions provided by UV.',
    successDescription: 'List of python versions',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsListAllWorkspaceDependencies = os
  .route({
    method: 'GET',
    path: '/configs/list_all_workspace_dependencies',
    tags: ['config'],
    summary: 'list all workspace dependencies',
    successDescription: 'a list of workspace dependency summaries',
  })
  .output(
    v.array(
      v.object({
        workspace_id: v.string(),
        name: v.optional(v.string()),
        language: ScriptLangSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsListAllDedicatedWithDeps = os
  .route({
    method: 'GET',
    path: '/configs/list_all_dedicated_with_deps',
    tags: ['config'],
    summary: 'list all dedicated scripts with their dependencies',
    successDescription: 'a list of dedicated scripts with workspace dependencies',
  })
  .output(
    v.array(
      v.object({
        workspace_id: v.string(),
        path: v.string(),
        language: ScriptLangSchema,
        workspace_dep_names: v.array(v.string()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
