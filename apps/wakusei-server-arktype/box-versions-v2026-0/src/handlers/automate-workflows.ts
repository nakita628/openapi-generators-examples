import { os } from '@orpc/server'
import { type } from 'arktype'
import { AutomateWorkflowsSchema } from '../components'

export const getAutomateWorkflows = os
  .route({
    method: 'GET',
    path: '/automate_workflows',
    tags: ['Automate Workflows'],
    summary: 'List Automate workflows defined as callable actions',
    description:
      'Returns workflow actions from Automate for a folder, using the\n`WORKFLOW` action category.',
    successDescription: 'Returns workflow actions that can be manually started.',
  })
  .input(
    type({
      folder_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
    }),
  )
  .output(AutomateWorkflowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomateWorkflowsWorkflowIdStart = os
  .route({
    method: 'POST',
    path: '/automate_workflows/{workflow_id}/start',
    tags: ['Automate Workflows'],
    summary: 'Start Automate workflow',
    description: 'Starts an Automate workflow manually by using a workflow action ID and file IDs.',
    successStatus: 204,
    successDescription: 'Starts the workflow.',
  })
  .input(
    type({
      workflow_id: type('string'),
      workflow_action_id: type('string').describe(
        'The callable action ID used to trigger the selected workflow.',
      ),
      file_ids: type('string[]')
        .and(type('unknown[] >= 1'))
        .describe('The files to process with the selected workflow.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
