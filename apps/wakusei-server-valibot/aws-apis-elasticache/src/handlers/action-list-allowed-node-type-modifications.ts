import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListAllowedNodeTypeModifications = os
  .route({
    method: 'GET',
    path: '/#Action=ListAllowedNodeTypeModifications',
    description:
      "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheClusterId: v.optional(v.string()),
      ReplicationGroupId: v.optional(v.string()),
      Action: v.literal('ListAllowedNodeTypeModifications'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      Action: v.literal('ListAllowedNodeTypeModifications'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
