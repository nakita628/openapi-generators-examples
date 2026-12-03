import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentKeySchema,
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
} from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('listAcceptedNodes').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the nodes' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNodes: t.procedure
    .input(NodeAddSchema)
    .output(
      z.object({
        action: z.literal('createNode').meta({ description: 'The id of the action' }),
        data: z.object({
          created: z.array(
            z
              .string()
              .meta({
                description: 'created nodes ID',
                examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
              }),
          ),
          failed: z.array(z.string().meta({ description: 'failed nodes ID' })),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesApplyPolicy: t.procedure
    .output(
      z.object({
        action: z.literal('applyPolicyAllNodes').meta({ description: 'The id of the action' }),
        data: z.array(
          z.object({
            hostname: z
              .string()
              .meta({ description: 'Node hostname', examples: ['node.example.com'] })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Rudder id of the node',
                examples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
              })
              .exactOptional(),
            result: z
              .string()
              .meta({ description: 'Result or policy application trigger', examples: ['Started'] })
              .exactOptional(),
          }),
        ),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesPending: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('listPendingNodes').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the nodes' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesPendingNodeId: t.procedure
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        status: z
          .enum(['accepted', 'refused'])
          .meta({ description: 'New status of the pending node', examples: ['accepted'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('changePendingNodeStatus').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatus: t.procedure
    .input(
      z.object({
        ids: z
          .string()
          .default('default')
          .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('getNodesStatus').meta({ description: 'The id of the action' }),
        data: z
          .object({
            nodes: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'Unique id of the node',
                      examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                    }),
                  status: z
                    .enum(['pending', 'accepted', 'deleted', 'unknown'])
                    .meta({ description: 'Status of the node' }),
                }),
              )
              .meta({ description: 'List of nodeId and associated status' }),
          })
          .meta({ description: 'List of nodeId and associated status' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('nodeDetails').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeId: t.procedure
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        agentKey: AgentKeySchema.exactOptional(),
        policyMode: z
          .enum(['audit', 'enforce', 'default'])
          .meta({
            description:
              'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
            examples: ['audit'],
          })
          .exactOptional(),
        properties: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Property name', examples: ['datacenter'] }),
              value: z
                .any()
                .meta({
                  description: 'Property value (can be a string or JSON object)',
                  examples: ['AMS2'],
                }),
            }),
          )
          .exactOptional(),
        state: z
          .enum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'])
          .meta({
            description:
              'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
            examples: ['enabled'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateNode').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodesNodeId: t.procedure
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        mode: z
          .enum(['move', 'erase'])
          .default('move')
          .meta({ examples: ['move'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('deleteNode').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdApplyPolicy: t.procedure
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchData: t.procedure
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z
          .literal('ReloadAllDatasourcesOneNode')
          .meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchDataDatasourceId: t.procedure
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        datasourceId: z.string().meta({ examples: ['test-data-source'] }),
      }),
    )
    .output(
      z.object({
        action: z
          .literal('ReloadOneDatasourceOneNode')
          .meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdInheritedProperties: t.procedure
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('nodeInheritedProperties').meta({ description: 'The id of the action' }),
        data: z
          .array(NodeInheritedPropertiesSchema)
          .meta({ description: 'Information about the node inherited properties' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
