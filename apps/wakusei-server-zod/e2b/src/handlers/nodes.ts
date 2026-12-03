import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ clusterID: z.uuid().exactOptional() }))
  .output(z.array(NodeSchema))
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
  .input(z.object({ nodeID: z.string(), clusterID: z.uuid().exactOptional() }))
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
    z.object({
      nodeID: z.string(),
      clusterID: z.uuid().meta({ description: 'Identifier of the cluster' }).exactOptional(),
      status: NodeStatusSchema,
      owner: z
        .string()
        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
        .min(1)
        .max(63)
        .meta({
          description:
            'Owner of a standby override; required to release a standby that carries one',
        })
        .exactOptional(),
      force: z
        .boolean()
        .meta({ description: 'Apply the status and owner regardless of the recorded owner' })
        .exactOptional(),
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
  .input(z.object({ nodeID: z.string(), clusterID: z.uuid().exactOptional() }))
  .output(NodeSandboxesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
