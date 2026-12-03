import { os } from '@orpc/server'
import * as z from 'zod'

export const postScaleoutrelayDemoteNodeId = os
  .route({
    method: 'POST',
    path: '/scaleoutrelay/demote/{nodeId}',
    tags: ['🧩 Scale out Relay'],
    summary: 'Demote a relay to simple node',
    description: 'Demote a relay to a simple node.',
    successDescription: 'Demote to node response',
  })
  .input(
    z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('demoteToNode').meta({ description: 'The id of the action' }),
      data: z
        .string()
        .meta({
          description: 'Success or error message',
          examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScaleoutrelayPromoteNodeId = os
  .route({
    method: 'POST',
    path: '/scaleoutrelay/promote/{nodeId}',
    tags: ['🧩 Scale out Relay'],
    summary: 'Promote a node to relay',
    description: 'Promote a node to relay',
    successDescription: 'Promote response',
  })
  .input(
    z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('promoteToRelay').meta({ description: 'The id of the action' }),
      data: z
        .string()
        .meta({
          description: 'Success or error message',
          examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
