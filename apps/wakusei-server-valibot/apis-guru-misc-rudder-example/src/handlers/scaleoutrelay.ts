import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      nodeId: v.pipe(
        v.string(),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('demoteToNode'), v.description('The id of the action')),
      data: v.pipe(
        v.string(),
        v.description('Success or error message'),
        v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      nodeId: v.pipe(
        v.string(),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('promoteToRelay'), v.description('The id of the action')),
      data: v.pipe(
        v.string(),
        v.description('Success or error message'),
        v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
