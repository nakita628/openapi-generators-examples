import { os } from '@orpc/server'
import * as z from 'zod'
import { SREMemorySchema } from '../components'

export const getSreAgentMemories = os
  .route({
    method: 'GET',
    path: '/sre_agent/memories',
    tags: ['SRE Agent'],
    summary: 'List SRE Agent memories',
    description:
      'Search SRE Agent memories for the account.\n\nMemories are knowledge learned by the SRE Agent, including service runbooks, service profiles,\nincident playbooks, and incident summaries. Filter by service ID, incident ID, or memory type to retrieve\nrelevant memories.\n\nScoped OAuth requires: `incident.read`\n',
    successDescription: 'An array of SRE Agent memories.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      service_id: z.string().exactOptional(),
      incident_id: z.string().exactOptional(),
      type: z.enum(['runbook', 'service_profile', 'incident_playbook']).exactOptional(),
    }),
  )
  .output(z.object({ memories: z.array(SREMemorySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSreAgentMemoriesId = os
  .route({
    method: 'PUT',
    path: '/sre_agent/memories/{id}',
    tags: ['SRE Agent'],
    summary: 'Update an SRE Agent memory',
    description:
      'Update an existing SRE Agent memory. Changes to the runbook may not update in a currently ongoing conversation, but will be available to new conversations. To modify the runbook for an in progress conversation update the runbook via the agent instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
    successDescription: 'The SRE Agent memory that was updated.',
  })
  .input(
    z.object({
      id: z.string(),
      memory: z.object({
        content: z.string().meta({ description: 'The content of the SRE memory.' }),
      }),
    }),
  )
  .output(z.object({ memory: SREMemorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSreAgentMemoriesId = os
  .route({
    method: 'DELETE',
    path: '/sre_agent/memories/{id}',
    tags: ['SRE Agent'],
    summary: 'Delete an SRE Agent memory',
    description:
      'Permanently delete an SRE Agent memory. Deleting a runbook may not delete it immediately from a currently running conversation, but will remove it from all future conversations. To modify an in progress conversation ask the agent to delete the runbook instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
    successStatus: 204,
    successDescription: 'The SRE Agent memory was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
