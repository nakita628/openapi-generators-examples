import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListAllowedNodeTypeModifications = os
  .route({
    method: 'GET',
    path: '/#Action=ListAllowedNodeTypeModifications',
    description:
      "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheClusterId: z.string().exactOptional(),
      ReplicationGroupId: z.string().exactOptional(),
      Action: z.literal('ListAllowedNodeTypeModifications'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListAllowedNodeTypeModifications = os
  .route({
    method: 'POST',
    path: '/#Action=ListAllowedNodeTypeModifications',
    description:
      "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ListAllowedNodeTypeModifications'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
