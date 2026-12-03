import { os } from '@orpc/server'
import { type } from 'arktype'

export const postScaleoutrelayDemoteNodeId = os
  .route({
    method: 'POST',
    path: '/scaleoutrelay/demote/{nodeId}',
    tags: ['🧩 Scale out Relay'],
    summary: 'Demote a relay to simple node',
    description: 'Demote a relay to a simple node.',
    successDescription: 'Demote to node response',
  })
  .input(type({ nodeId: type('string') }))
  .output(
    type({
      action: type("'demoteToNode'").describe('The id of the action'),
      data: type('string').describe('Success or error message'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ nodeId: type('string') }))
  .output(
    type({
      action: type("'promoteToRelay'").describe('The id of the action'),
      data: type('string').describe('Success or error message'),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
