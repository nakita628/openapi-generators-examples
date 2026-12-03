import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(type({ name: 'string', config: 'unknown' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsGetName = os
  .route({
    method: 'GET',
    path: '/configs/get/{name}',
    tags: ['config'],
    summary: 'get config',
    successDescription: 'a config',
  })
  .input(type({ name: type('string') }))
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
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConfigsUpdateName = os
  .route({
    method: 'DELETE',
    path: '/configs/update/{name}',
    tags: ['config'],
    summary: 'Delete Config',
    successDescription: 'Delete config',
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsList = os
  .route({
    method: 'GET',
    path: '/configs/list',
    tags: ['config'],
    summary: 'list configs',
    successDescription: 'list of configs',
  })
  .output(type(ConfigSchema).array())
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
    type({
      worker_group: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AutoscalingEventSchema).array())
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
    type({
      worker_group: type('string'),
      'include_decisions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ worker_group: type('string'), record: type('boolean') }))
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
    type({
      worker_group: type('string'),
      desired_workers: type('number.integer >= 0'),
      integration: type({
        type: "'script' | 'kubernetes' | 'dryrun'",
        'path?': 'string',
        'tag?': 'string',
      }).describe("The integration to run, as in the worker group's autoscaling config"),
    }),
  )
  .output(type({ 'job_id?': 'string | null' }))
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
  .output(type('string[]'))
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
    type(type({ workspace_id: 'string', 'name?': 'string', language: ScriptLangSchema })).array(),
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
    type(
      type({
        workspace_id: 'string',
        path: 'string',
        language: ScriptLangSchema,
        workspace_dep_names: 'string[]',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
