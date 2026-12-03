import { os } from '@orpc/server'
import { type } from 'arktype'
import { NodeDetailSchema, NodeSandboxesSchema, NodeSchema, NodeStatusSchema } from '../components'

export const getNodes = os
  .route({
    method: 'GET',
    path: '/nodes',
    tags: ['admin'],
    summary: 'List nodes',
    description: 'List all nodes',
    successDescription: 'Successfully returned all nodes',
  })
  .input(type({ 'clusterID?': type('string.uuid') }))
  .output(type(NodeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeID = os
  .route({
    method: 'GET',
    path: '/nodes/{nodeID}',
    tags: ['admin'],
    summary: 'Node info',
    description: 'Get node info',
    successDescription: 'Successfully returned the node',
  })
  .input(type({ nodeID: type('string'), 'clusterID?': type('string.uuid') }))
  .output(NodeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeID = os
  .route({
    method: 'POST',
    path: '/nodes/{nodeID}',
    tags: ['admin'],
    summary: 'Change node status',
    description: 'Change status of a node',
    successStatus: 204,
    successDescription: 'The node status was changed successfully',
  })
  .input(
    type({
      nodeID: type('string'),
      'clusterID?': type('string.uuid').describe('Identifier of the cluster'),
      status: NodeStatusSchema,
      'owner?': type('string')
        .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Owner of a standby override; required to release a standby that carries one'),
      'force?': type('boolean').describe(
        'Apply the status and owner regardless of the recorded owner',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIDSandboxes = os
  .route({
    method: 'GET',
    path: '/nodes/{nodeID}/sandboxes',
    tags: ['admin'],
    summary: 'Node sandboxes',
    description: 'List the sandboxes the API confirms are running on the node',
    successDescription: "Successfully returned the node's sandboxes",
  })
  .input(type({ nodeID: type('string'), 'clusterID?': type('string.uuid') }))
  .output(NodeSandboxesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
