import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CPUCountSchema,
  FromImageRegistrySchema,
  ListedSandboxSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  MemoryMBSchema,
  NewSandboxV2Schema,
  OrderDirectionSchema,
  SandboxLogsV2ResponseSchema,
  SandboxSchema,
  SandboxStateSchema,
  TemplateSchema,
  TemplateStepSchema,
  TemplateUpdateResponseSchema,
  TemplateV2Schema,
} from '../components'

export const getV2Sandboxes = os
  .route({
    method: 'GET',
    path: '/v2/sandboxes',
    tags: ['sandboxes'],
    summary: 'List sandboxes (v2)',
    description: 'List all sandboxes',
    successDescription: 'Successfully returned all running sandboxes',
  })
  .input(
    z.object({
      metadata: z.string().exactOptional(),
      state: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxStateSchema),
          ),
        )
        .exactOptional(),
      order: OrderDirectionSchema.exactOptional(),
      startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      template: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(ListedSandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Sandboxes = os
  .route({
    method: 'POST',
    path: '/v2/sandboxes',
    tags: ['sandboxes'],
    summary: 'Create sandbox (v2)',
    description:
      'Create a sandbox from the template. All system communication with the sandbox is secured.',
    successStatus: 201,
    successDescription: 'The sandbox was created successfully',
  })
  .input(NewSandboxV2Schema)
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SandboxesSandboxIDLogs = os
  .route({
    method: 'GET',
    path: '/v2/sandboxes/{sandboxID}/logs',
    tags: ['sandboxes'],
    summary: 'Sandbox logs (v2)',
    description: 'Get sandbox logs',
    successDescription: 'Successfully returned the sandbox logs',
  })
  .input(
    z.object({
      sandboxID: z.string(),
      cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(1000),
        )
        .default(1000)
        .exactOptional(),
      direction: LogsDirectionSchema.exactOptional(),
      level: LogLevelSchema.exactOptional(),
      search: z.string().max(256).exactOptional(),
    }),
  )
  .output(SandboxLogsV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SandboxesSandboxIDConnect = os
  .route({
    method: 'POST',
    path: '/v2/sandboxes/{sandboxID}/connect',
    tags: ['sandboxes'],
    summary: 'Connect sandbox (v2)',
    description:
      "Returns sandbox details. If the sandbox is paused, it will be resumed. TTL is only extended. The request body is optional; an omitted timeout defaults to 300 seconds. Answers 409 with error_code sandbox_snapshot_guest_agent_unresponsive when the paused sandbox's snapshot was taken while its guest agent was not responding and the request did not ask for `memory: false`.",
    successDescription: 'The sandbox was already running',
  })
  .input(
    z.object({
      sandboxID: z.string(),
      timeout: z
        .int32()
        .min(1)
        .default(300)
        .meta({
          description:
            'Timeout in seconds from the current time after which the sandbox should expire',
        })
        .exactOptional(),
      memory: z
        .boolean()
        .meta({
          description:
            'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
        })
        .exactOptional(),
      memoryMB: MemoryMBSchema.meta({
        description:
          "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
      }).exactOptional(),
      cpuCount: CPUCountSchema.meta({
        description:
          "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
      }).exactOptional(),
    }),
  )
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Templates = os
  .route({
    method: 'GET',
    path: '/v2/templates',
    tags: ['templates'],
    summary: 'List templates (v2)',
    description: 'List all templates',
    successDescription: 'Successfully returned all templates',
  })
  .input(
    z.object({
      teamID: z
        .string()
        .meta({
          description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
        })
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(TemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2TemplatesTemplateIDBuildsBuildID = os
  .route({
    method: 'POST',
    path: '/v2/templates/{templateID}/builds/{buildID}',
    tags: ['templates'],
    summary: 'Start template build (v2)',
    description:
      'Start the build. With an Idempotency-Key, replays continue to work after the build has left the waiting state.',
    successStatus: 202,
    successDescription: 'The build has started',
  })
  .input(
    z.object({
      templateID: z.string(),
      buildID: z.string(),
      fromImage: z
        .string()
        .min(1)
        .meta({ description: 'Image to use as a base for the template build' })
        .exactOptional(),
      fromTemplate: z
        .string()
        .min(1)
        .meta({ description: 'Template to use as a base for the template build' })
        .exactOptional(),
      fromImageRegistry: FromImageRegistrySchema.exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({
          description: 'Whether the whole build should be forced to run regardless of the cache',
        })
        .exactOptional(),
      steps: z
        .array(TemplateStepSchema)
        .default([])
        .meta({ description: 'List of steps to execute in the template build' })
        .exactOptional(),
      startCmd: z
        .string()
        .meta({ description: 'Start command to execute in the template after the build' })
        .exactOptional(),
      readyCmd: z
        .string()
        .meta({ description: 'Ready check command to execute in the template after the build' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TemplatesTemplateID = os
  .route({
    method: 'GET',
    path: '/v2/templates/{templateID}',
    tags: ['templates'],
    summary: 'Template info (v2)',
    description:
      'Get a template by its ID or name, with its default build and without its other builds.',
    successDescription: 'Successfully returned the template',
  })
  .input(z.object({ templateID: z.string() }))
  .output(TemplateV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2TemplatesTemplateID = os
  .route({
    method: 'PATCH',
    path: '/v2/templates/{templateID}',
    tags: ['templates'],
    summary: 'Update template (v2)',
    description: 'Update template',
    successDescription: 'The template was updated successfully',
  })
  .input(
    z.object({
      templateID: z.string(),
      public: z
        .boolean()
        .meta({ description: 'Whether the template is public or only accessible by the team' })
        .exactOptional(),
    }),
  )
  .output(TemplateUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
