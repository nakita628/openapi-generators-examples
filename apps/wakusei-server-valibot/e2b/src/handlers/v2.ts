import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      metadata: v.optional(v.string()),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SandboxStateSchema),
        ),
      ),
      order: v.optional(OrderDirectionSchema),
      startedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      template: v.optional(v.string()),
      nextToken: v.optional(v.string()),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.array(ListedSandboxSchema))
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
    v.object({
      sandboxID: v.string(),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      direction: v.optional(LogsDirectionSchema),
      level: v.optional(LogLevelSchema),
      search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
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
    v.object({
      sandboxID: v.string(),
      timeout: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            300,
          ),
          v.description(
            'Timeout in seconds from the current time after which the sandbox should expire',
          ),
        ),
      ),
      memory: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
          ),
        ),
      ),
      memoryMB: v.optional(
        v.pipe(
          MemoryMBSchema,
          v.description(
            "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
          ),
        ),
      ),
      cpuCount: v.optional(
        v.pipe(
          CPUCountSchema,
          v.description(
            "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
          ),
        ),
      ),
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
    v.object({
      teamID: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
        ),
      ),
      nextToken: v.optional(v.string()),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.array(TemplateSchema))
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
    v.object({
      templateID: v.string(),
      buildID: v.string(),
      fromImage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Image to use as a base for the template build'),
        ),
      ),
      fromTemplate: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Template to use as a base for the template build'),
        ),
      ),
      fromImageRegistry: v.optional(FromImageRegistrySchema),
      force: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the whole build should be forced to run regardless of the cache'),
        ),
      ),
      steps: v.optional(
        v.pipe(
          v.optional(v.array(TemplateStepSchema), []),
          v.description('List of steps to execute in the template build'),
        ),
      ),
      startCmd: v.optional(
        v.pipe(
          v.string(),
          v.description('Start command to execute in the template after the build'),
        ),
      ),
      readyCmd: v.optional(
        v.pipe(
          v.string(),
          v.description('Ready check command to execute in the template after the build'),
        ),
      ),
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
  .input(v.object({ templateID: v.string() }))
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
    v.object({
      templateID: v.string(),
      public: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the template is public or only accessible by the team'),
        ),
      ),
    }),
  )
  .output(TemplateUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
