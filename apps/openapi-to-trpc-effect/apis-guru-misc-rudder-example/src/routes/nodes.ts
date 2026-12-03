import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
          composition: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
            .annotate({ jsonSchemaExamples: ['and'] }),
          select: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listAcceptedNodes').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
            description: 'Information about the nodes',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNodes: t.procedure
    .input(Schema.toStandardSchemaV1(NodeAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('createNode').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            created: Schema.Array(
              Schema.String.annotate({
                description: 'created nodes ID',
                jsonSchemaExamples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
              }),
            ),
            failed: Schema.Array(Schema.String.annotate({ description: 'failed nodes ID' })),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesApplyPolicy: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('applyPolicyAllNodes').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Array(
            Schema.Struct({
              hostname: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Node hostname',
                  jsonSchemaExamples: ['node.example.com'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Rudder id of the node',
                  jsonSchemaExamples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
                }),
              ),
              result: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Result or policy application trigger',
                  jsonSchemaExamples: ['Started'],
                }),
              ),
            }),
          ),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesPending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
          composition: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
            .annotate({ jsonSchemaExamples: ['and'] }),
          select: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listPendingNodes').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
            description: 'Information about the nodes',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesPendingNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          status: Schema.optionalKey(
            Schema.Literals(['accepted', 'refused']).annotate({
              description: 'New status of the pending node',
              jsonSchemaExamples: ['accepted'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('changePendingNodeStatus').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
            description: 'Information about the node',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getNodesStatus').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            nodes: Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Unique id of the node',
                  jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                }),
                status: Schema.Literals(['pending', 'accepted', 'deleted', 'unknown']).annotate({
                  description: 'Status of the node',
                }),
              }),
            ).annotate({ description: 'List of nodeId and associated status' }),
          }).annotate({ description: 'List of nodeId and associated status' }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          include: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('nodeDetails').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
            description: 'Information about the node',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          agentKey: Schema.optionalKey(AgentKeySchema),
          policyMode: Schema.optionalKey(
            Schema.Literals(['audit', 'enforce', 'default']).annotate({
              description:
                'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
              jsonSchemaExamples: ['audit'],
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Property name',
                  jsonSchemaExamples: ['datacenter'],
                }),
                value: Schema.Unknown.annotate({
                  description: 'Property value (can be a string or JSON object)',
                  jsonSchemaExamples: ['AMS2'],
                }),
              }),
            ),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'enabled',
              'ignored',
              'empty-policies',
              'initializing',
              'preparing-eol',
            ]).annotate({
              description:
                'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
              jsonSchemaExamples: ['enabled'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateNode').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
            description: 'Information about the node',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          mode: Schema.Literals(['move', 'erase'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('move')))
            .annotate({ jsonSchemaExamples: ['move'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteNode').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
            description: 'Information about the node',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdApplyPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('ReloadAllDatasourcesOneNode').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
            ],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchDataDatasourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('ReloadOneDatasourceOneNode').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
            ],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdInheritedProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('nodeInheritedProperties').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Array(NodeInheritedPropertiesSchema).annotate({
            description: 'Information about the node inherited properties',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
