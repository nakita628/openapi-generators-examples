import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      service_id: v.optional(v.string()),
      incident_id: v.optional(v.string()),
      type: v.optional(v.picklist(['runbook', 'service_profile', 'incident_playbook'])),
    }),
  )
  .output(v.object({ memories: v.array(SREMemorySchema) }))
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
    v.object({
      id: v.string(),
      memory: v.object({
        content: v.pipe(v.string(), v.description('The content of the SRE memory.')),
      }),
    }),
  )
  .output(v.object({ memory: SREMemorySchema }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
