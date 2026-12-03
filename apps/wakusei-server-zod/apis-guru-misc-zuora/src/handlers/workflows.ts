import { os } from '@orpc/server'
import * as z from 'zod'

export const getWorkflows = os
  .route({
    method: 'GET',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'List workflows',
    description: 'Retrieves a list of workflows available in your Zuora tenant.      \n',
  })
  .input(
    z.object({
      callout_trigger: z.stringbool().exactOptional(),
      interval: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ondemand_trigger: z.stringbool().exactOptional(),
      scheduled_trigger: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ startDate: z.iso.date(), endDate: z.iso.date(), metrics: z.string() }))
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      instance: z.stringbool().exactOptional(),
      action_type: z.string().exactOptional(),
      object: z.string().exactOptional(),
      object_id: z.string().exactOptional(),
      call_type: z.string().exactOptional(),
      workflow_id: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ task_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsTasksTaskIdRerun = os
  .route({
    method: 'POST',
    path: '/workflows/tasks/{task_id}/rerun',
    tags: ['Workflows'],
    summary: 'Rerun a workflow task',
    description: 'Reruns a specific workflow task by its ID.\n',
  })
  .input(z.object({ task_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/workflows/{workflow_id}',
    tags: ['Workflows'],
    summary: 'Retrieve a workflow',
    description: 'Retrieves information about a specific workflow by its ID.\n',
  })
  .input(z.object({ workflow_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflow_id}',
    tags: ['Workflows'],
    summary: 'Delete a workflow',
    description: 'Deletes a specific workflow by its ID.\n',
  })
  .input(z.object({ workflow_id: z.string() }))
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
  .input(z.object({ workflow_id: z.string() }))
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
    z.object({
      workflow_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      workflow_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
