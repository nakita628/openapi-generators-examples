import { os } from '@orpc/server'
import * as v from 'valibot'

export const getWorkflows = os
  .route({
    method: 'GET',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'List workflows',
    description: 'Retrieves a list of workflows available in your Zuora tenant.      \n',
  })
  .input(
    v.object({
      callout_trigger: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      interval: v.optional(v.string()),
      name: v.optional(v.string()),
      ondemand_trigger: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      scheduled_trigger: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsImport = os
  .route({
    method: 'POST',
    path: '/workflows/import',
    tags: ['Workflows'],
    summary: 'Import a workflow',
    description:
      'Creates a copy of a workflow using the exported JSON document of the original workflow.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsMetricsJson = os
  .route({
    method: 'GET',
    path: '/workflows/metrics.json',
    tags: ['Workflows'],
    summary: 'Retrieve workflow task usage',
    description: 'Gets workflow task usage sorted by day within a specified time frame.\n',
  })
  .input(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      metrics: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsTasks = os
  .route({
    method: 'GET',
    path: '/workflows/tasks',
    tags: ['Workflows'],
    summary: 'List workflow tasks',
    description: 'Retrieves a list of workflow tasks available in your Zuora tenant.\n',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      instance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      action_type: v.optional(v.string()),
      object: v.optional(v.string()),
      object_id: v.optional(v.string()),
      call_type: v.optional(v.string()),
      workflow_id: v.optional(v.string()),
      tags: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkflowsTasksBatchUpdate = os
  .route({
    method: 'PUT',
    path: '/workflows/tasks/batch_update',
    tags: ['Workflows'],
    summary: 'Update workflow tasks',
    description: 'Updates a group of workflow tasks.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsTasksTaskId = os
  .route({
    method: 'GET',
    path: '/workflows/tasks/{task_id}',
    tags: ['Workflows'],
    summary: 'Retrieve a workflow task',
    description: 'Retrieves a specific workflow task by its ID.\n',
  })
  .input(v.object({ task_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsTasksTaskIdRerun = os
  .route({
    method: 'POST',
    path: '/workflows/tasks/{task_id}/rerun',
    tags: ['Workflows'],
    summary: 'Rerun a workflow task',
    description: 'Reruns a specific workflow task by its ID.\n',
  })
  .input(v.object({ task_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/workflows/{workflow_id}',
    tags: ['Workflows'],
    summary: 'Retrieve a workflow',
    description: 'Retrieves information about a specific workflow by its ID.\n',
  })
  .input(v.object({ workflow_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflow_id}',
    tags: ['Workflows'],
    summary: 'Delete a workflow',
    description: 'Deletes a specific workflow by its ID.\n',
  })
  .input(v.object({ workflow_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowId = os
  .route({
    method: 'PATCH',
    path: '/workflows/{workflow_id}',
    tags: ['Workflows'],
    summary: 'Update a workflow definition',
    description:
      'Updates the definition of a specific workflow by its ID, which allows you to [configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow) via API.\n',
  })
  .input(v.object({ workflow_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowIdExport = os
  .route({
    method: 'GET',
    path: '/workflows/{workflow_id}/export',
    tags: ['Workflows'],
    summary: 'Export a workflow',
    description:
      'Export a Workflow in a JSON document. This document can be used to create a copy of this workflow.',
  })
  .input(
    v.object({
      workflow_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsWorkflowIdRun = os
  .route({
    method: 'POST',
    path: '/workflows/{workflow_id}/run',
    tags: ['Workflows'],
    summary: 'Run a workflow',
    description:
      'Run a specified workflow. In the request body, you can include parameters that you want to pass to the workflow. For the parameters to be recognized and picked up by tasks in the workflow, you need to define the parameters first. \n\nTo learn about how to define parameters, see [Configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow).\n',
  })
  .input(
    v.object({
      workflow_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
