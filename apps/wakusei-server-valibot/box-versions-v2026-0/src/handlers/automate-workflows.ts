import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      folder_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      marker: v.optional(v.string()),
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
    v.object({
      workflow_id: v.string(),
      workflow_action_id: v.pipe(
        v.string(),
        v.description('The callable action ID used to trigger the selected workflow.'),
        v.metadata({ examples: ['981'] }),
      ),
      file_ids: v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.metadata({ examples: ['123'] }))), v.minLength(1)),
        v.description('The files to process with the selected workflow.'),
        v.metadata({ examples: [['123']] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
