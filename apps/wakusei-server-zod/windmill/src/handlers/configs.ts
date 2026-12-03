import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(z.object({ name: z.string(), config: z.any() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsGetName = os
  .route({
    method: 'GET',
    path: '/configs/get/{name}',
    tags: ['config'],
    summary: 'get config',
    successDescription: 'a config',
  })
  .input(z.object({ name: z.string() }))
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
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConfigsUpdateName = os
  .route({
    method: 'DELETE',
    path: '/configs/update/{name}',
    tags: ['config'],
    summary: 'Delete Config',
    successDescription: 'Delete config',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsList = os
  .route({
    method: 'GET',
    path: '/configs/list',
    tags: ['config'],
    summary: 'list configs',
    successDescription: 'list of configs',
  })
  .output(z.array(ConfigSchema))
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
    z.object({
      worker_group: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AutoscalingEventSchema))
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
  .input(z.object({ worker_group: z.string(), include_decisions: z.stringbool().exactOptional() }))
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
  .input(z.object({ worker_group: z.string(), record: z.boolean() }))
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
    z.object({
      worker_group: z.string(),
      desired_workers: z.int().min(0),
      integration: z
        .object({
          type: z.enum(['script', 'kubernetes', 'dryrun']),
          path: z.string().exactOptional(),
          tag: z.string().exactOptional(),
        })
        .meta({
          description: "The integration to run, as in the worker group's autoscaling config",
        }),
    }),
  )
  .output(z.object({ job_id: z.string().nullable().exactOptional() }))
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
  .output(z.array(z.string()))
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
    z.array(
      z.object({
        workspace_id: z.string(),
        name: z.string().exactOptional(),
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
    z.array(
      z.object({
        workspace_id: z.string(),
        path: z.string(),
        language: ScriptLangSchema,
        workspace_dep_names: z.array(z.string()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
