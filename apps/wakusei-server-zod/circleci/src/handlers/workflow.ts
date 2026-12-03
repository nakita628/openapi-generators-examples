import { os } from '@orpc/server'
import * as z from 'zod'
import { WorkflowSchema } from '../components'

export const postWorkflowIdApproveApprovalRequestId = os
  .route({
    method: 'POST',
    path: '/workflow/{id}/approve/{approval_request_id}',
    tags: ['Workflow'],
    summary: 'Approve a job',
    description: 'Approves a pending approval job in a workflow.',
    successStatus: 202,
    successDescription: 'A confirmation message.',
  })
  .input(z.object({ approval_request_id: z.uuid(), id: z.uuid() }))
  .output(
    z
      .object({ message: z.string().meta({ description: 'A human-readable message' }) })
      .meta({ description: 'message response' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowIdCancel = os
  .route({
    method: 'POST',
    path: '/workflow/{id}/cancel',
    tags: ['Workflow'],
    summary: 'Cancel a workflow',
    description: 'Cancels a running workflow.',
    successStatus: 202,
    successDescription: 'A confirmation message.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z
      .object({ message: z.string().meta({ description: 'A human-readable message' }) })
      .meta({ description: 'message response' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowIdJob = os
  .route({
    method: 'GET',
    path: '/workflow/{id}/job',
    tags: ['Workflow'],
    summary: "Get a workflow's jobs",
    description: 'Returns a sequence of jobs for a workflow.',
    successDescription: 'A paginated sequence of jobs.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      items: z.array(
        z
          .object({
            canceled_by: z
              .uuid()
              .meta({ description: 'The unique ID of the user.' })
              .exactOptional(),
            dependencies: z
              .array(z.uuid().meta({ description: 'The unique ID of the job.' }))
              .meta({
                description:
                  'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
              }),
            job_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of the job.', examples: [1] })
              .exactOptional(),
            id: z.uuid().meta({ description: 'The unique ID of the job.' }),
            started_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the job started.' }),
            name: z.string().meta({ description: 'The name of the job.' }),
            approved_by: z
              .uuid()
              .meta({ description: 'The unique ID of the user.' })
              .exactOptional(),
            project_slug: z
              .string()
              .meta({
                description: 'The project-slug for the job.',
                examples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
            status: z
              .enum([
                'success',
                'running',
                'not_run',
                'failed',
                'retried',
                'queued',
                'not_running',
                'infrastructure_fail',
                'timedout',
                'on_hold',
                'terminated-unknown',
                'blocked',
                'canceled',
                'unauthorized',
              ])
              .meta({ description: 'The current status of the job.' }),
            type: z.enum(['build', 'approval']).meta({ description: 'The type of job.' }),
            requires: z
              .record(
                z.string(),
                z
                  .array(z.enum(['success', 'not_run', 'failed', 'canceled', 'unauthorized']))
                  .meta({
                    description:
                      'A sequence of statuses that the job must have one of to satisfy a dependency.',
                  }),
              )
              .meta({
                description:
                  'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                examples: [
                  {
                    'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                    '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                    'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                  },
                ],
              })
              .exactOptional(),
            stopped_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The time when the job stopped.' })
              .exactOptional(),
            approval_request_id: z
              .uuid()
              .meta({ description: 'The unique ID of the job.' })
              .exactOptional(),
          })
          .meta({ description: 'Job' }),
      ),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowIdRerun = os
  .route({
    method: 'POST',
    path: '/workflow/{id}/rerun',
    tags: ['Workflow'],
    summary: 'Rerun a workflow',
    description: 'Reruns a workflow.',
    successStatus: 202,
    successDescription: 'A confirmation message.',
  })
  .input(
    z.object({
      id: z.uuid(),
      enable_ssh: z
        .boolean()
        .meta({
          description:
            'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
          examples: [false],
        })
        .exactOptional(),
      from_failed: z
        .boolean()
        .meta({
          description:
            'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
          examples: [false],
        })
        .exactOptional(),
      jobs: z
        .array(z.uuid())
        .meta({
          description: 'A list of job IDs to rerun.',
          examples: [
            ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
          ],
        })
        .exactOptional(),
      sparse_tree: z
        .boolean()
        .meta({
          description:
            'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        workflow_id: z
          .uuid()
          .meta({
            description: 'The ID of the newly-created workflow.',
            examples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'],
          }),
      })
      .meta({ description: 'A response to rerunning a workflow' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowId = os
  .route({
    method: 'GET',
    path: '/workflow/{id}',
    tags: ['Workflow'],
    summary: 'Get a workflow',
    description: 'Returns summary fields of a workflow by ID.',
    successDescription: 'A workflow object.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
