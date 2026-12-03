import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      clusterID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(NodeSchema))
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
  .input(
    v.object({
      nodeID: v.string(),
      clusterID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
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
    v.object({
      nodeID: v.string(),
      clusterID: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier of the cluster'),
        ),
      ),
      status: NodeStatusSchema,
      owner: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description(
            'Owner of a standby override; required to release a standby that carries one',
          ),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Apply the status and owner regardless of the recorded owner'),
        ),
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
  .input(
    v.object({
      nodeID: v.string(),
      clusterID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(NodeSandboxesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
