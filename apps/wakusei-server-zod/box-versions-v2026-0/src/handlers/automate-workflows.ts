import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      folder_id: z.string(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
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
    z.object({
      workflow_id: z.string(),
      workflow_action_id: z
        .string()
        .meta({
          description: 'The callable action ID used to trigger the selected workflow.',
          examples: ['981'],
        }),
      file_ids: z
        .array(z.string().meta({ examples: ['123'] }))
        .min(1)
        .meta({
          description: 'The files to process with the selected workflow.',
          examples: [['123']],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
