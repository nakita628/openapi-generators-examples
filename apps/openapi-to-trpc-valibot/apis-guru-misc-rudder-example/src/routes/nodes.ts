import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.optional(v.string(), 'node'),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listAcceptedNodes'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the nodes'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNodes: t.procedure
    .input(NodeAddSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('createNode'), v.description('The id of the action')),
        data: v.object({
          created: v.array(
            v.pipe(
              v.string(),
              v.description('created nodes ID'),
              v.metadata({ examples: ['378740d3-c4a9-4474-8485-478e7e52db52'] }),
            ),
          ),
          failed: v.array(v.pipe(v.string(), v.description('failed nodes ID'))),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesApplyPolicy: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('applyPolicyAllNodes'), v.description('The id of the action')),
        data: v.array(
          v.partial(
            v.object({
              hostname: v.pipe(
                v.string(),
                v.description('Node hostname'),
                v.metadata({ examples: ['node.example.com'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('Rudder id of the node'),
                v.metadata({ examples: ['249e14ac-2418-457c-a27d-1650907b13c7'] }),
              ),
              result: v.pipe(
                v.string(),
                v.description('Result or policy application trigger'),
                v.metadata({ examples: ['Started'] }),
              ),
            }),
          ),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesPending: t.procedure
    .input(
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.optional(v.string(), 'node'),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listPendingNodes'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the nodes'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesPendingNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['accepted', 'refused']),
            v.description('New status of the pending node'),
            v.metadata({ examples: ['accepted'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('changePendingNodeStatus'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatus: t.procedure
    .input(
      v.object({
        ids: v.pipe(
          v.optional(v.string(), 'default'),
          v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getNodesStatus'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            nodes: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Unique id of the node'),
                    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
                  ),
                  status: v.pipe(
                    v.picklist(['pending', 'accepted', 'deleted', 'unknown']),
                    v.description('Status of the node'),
                  ),
                }),
              ),
              v.description('List of nodeId and associated status'),
            ),
          }),
          v.description('List of nodeId and associated status'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('nodeDetails'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        agentKey: v.optional(AgentKeySchema),
        policyMode: v.optional(
          v.pipe(
            v.picklist(['audit', 'enforce', 'default']),
            v.description(
              'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
            ),
            v.metadata({ examples: ['audit'] }),
          ),
        ),
        properties: v.optional(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Property name'),
                v.metadata({ examples: ['datacenter'] }),
              ),
              value: v.pipe(
                v.any(),
                v.description('Property value (can be a string or JSON object)'),
                v.metadata({ examples: ['AMS2'] }),
              ),
            }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol']),
            v.description(
              'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
            ),
            v.metadata({ examples: ['enabled'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateNode'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodesNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['move', 'erase']), 'move'),
          v.metadata({ examples: ['move'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteNode'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdApplyPolicy: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchData: t.procedure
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
        action: v.pipe(
          v.literal('ReloadAllDatasourcesOneNode'),
          v.description('The id of the action'),
        ),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchDataDatasourceId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('ReloadOneDatasourceOneNode'),
          v.description('The id of the action'),
        ),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdInheritedProperties: t.procedure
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
        action: v.pipe(v.literal('nodeInheritedProperties'), v.description('The id of the action')),
        data: v.pipe(
          v.array(NodeInheritedPropertiesSchema),
          v.description('Information about the node inherited properties'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
