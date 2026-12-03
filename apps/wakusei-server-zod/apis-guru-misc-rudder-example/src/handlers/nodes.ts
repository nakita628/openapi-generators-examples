import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AgentKeySchema,
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
} from '../components'

export const getNodes = os
  .route({
    method: 'GET',
    path: '/nodes',
    tags: ['Nodes'],
    summary: 'List managed nodes',
    description: 'Get information about the nodes managed by the target server',
    successDescription: 'Nodes',
  })
  .input(
    z.object({
      include: z
        .string()
        .default('default')
        .meta({ examples: ['minimal'] })
        .exactOptional(),
      query: z
        .object({
          composition: z
            .enum(['and', 'or'])
            .default('and')
            .meta({
              description: 'Boolean operator to use between each  `where` criteria.',
              examples: ['and'],
            })
            .exactOptional(),
          select: z
            .string()
            .default('node')
            .meta({
              description:
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            })
            .exactOptional(),
          where: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  attribute: z
                    .string()
                    .meta({ description: 'Attribute to compare', examples: ['OS'] })
                    .exactOptional(),
                  comparator: z
                    .string()
                    .meta({ description: 'Comparator to use', examples: ['eq'] })
                    .exactOptional(),
                  objectType: z
                    .string()
                    .meta({ description: 'Type of the object', examples: ['node'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Value to compare against', examples: ['Linux'] })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'List of criteria' })
            .exactOptional(),
        })
        .exactOptional(),
      where: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              attribute: z
                .string()
                .meta({ description: 'Attribute to compare', examples: ['OS'] })
                .exactOptional(),
              comparator: z
                .string()
                .meta({ description: 'Comparator to use', examples: ['eq'] })
                .exactOptional(),
              objectType: z
                .string()
                .meta({ description: 'Type of the object', examples: ['node'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value to compare against', examples: ['Linux'] })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'List of criteria' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNodes = os
  .route({
    method: 'PUT',
    path: '/nodes',
    tags: ['Nodes'],
    summary: 'Create one or several new nodes',
    description: 'Use the provided array of node information to create new nodes',
    successDescription: 'Creation information',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesApplyPolicy = os
  .route({
    method: 'POST',
    path: '/nodes/applyPolicy',
    tags: ['Nodes'],
    summary: 'Trigger an agent run on all nodes',
    description:
      'This API allows to trigger an agent run on all nodes. Response contains a json stating if agent could be started on each node, but not if the run went fine and do not display any output from it. You can see the result of the run in Rudder web interface or in the each agent logs.',
    successDescription: 'Result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesPending = os
  .route({
    method: 'GET',
    path: '/nodes/pending',
    tags: ['Nodes'],
    summary: 'List pending nodes',
    description: 'Get information about the nodes pending acceptation',
    successDescription: 'Nodes',
  })
  .input(
    z.object({
      include: z
        .string()
        .default('default')
        .meta({ examples: ['minimal'] })
        .exactOptional(),
      query: z
        .object({
          composition: z
            .enum(['and', 'or'])
            .default('and')
            .meta({
              description: 'Boolean operator to use between each  `where` criteria.',
              examples: ['and'],
            })
            .exactOptional(),
          select: z
            .string()
            .default('node')
            .meta({
              description:
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            })
            .exactOptional(),
          where: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  attribute: z
                    .string()
                    .meta({ description: 'Attribute to compare', examples: ['OS'] })
                    .exactOptional(),
                  comparator: z
                    .string()
                    .meta({ description: 'Comparator to use', examples: ['eq'] })
                    .exactOptional(),
                  objectType: z
                    .string()
                    .meta({ description: 'Type of the object', examples: ['node'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Value to compare against', examples: ['Linux'] })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'List of criteria' })
            .exactOptional(),
        })
        .exactOptional(),
      where: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              attribute: z
                .string()
                .meta({ description: 'Attribute to compare', examples: ['OS'] })
                .exactOptional(),
              comparator: z
                .string()
                .meta({ description: 'Comparator to use', examples: ['eq'] })
                .exactOptional(),
              objectType: z
                .string()
                .meta({ description: 'Type of the object', examples: ['node'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value to compare against', examples: ['Linux'] })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'List of criteria' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesPendingNodeId = os
  .route({
    method: 'POST',
    path: '/nodes/pending/{nodeId}',
    tags: ['Nodes'],
    summary: 'Update pending Node status',
    description: 'Accept or refuse a pending node',
    successDescription: 'Nodes',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStatus = os
  .route({
    method: 'GET',
    path: '/nodes/status',
    tags: ['Nodes'],
    summary: 'Get nodes acceptation status',
    description: 'Get acceptation status (pending, accepted, deleted, unknown) of a list of nodes',
    successDescription: 'nodes',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeId = os
  .route({
    method: 'GET',
    path: '/nodes/{nodeId}',
    tags: ['Nodes'],
    summary: 'Get information about a node',
    description: 'Get details about a given node',
    successDescription: 'Nodes',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeId = os
  .route({
    method: 'POST',
    path: '/nodes/{nodeId}',
    tags: ['Nodes'],
    summary: 'Update node settings and properties',
    description: 'Update node settings and properties',
    successDescription: 'Nodes',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNodesNodeId = os
  .route({
    method: 'DELETE',
    path: '/nodes/{nodeId}',
    tags: ['Nodes'],
    summary: 'Delete a node',
    description: "Remove a node from the Rudder server. It won't be managed anymore.",
    successDescription: 'Nodes',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdApplyPolicy = os
  .route({
    method: 'POST',
    path: '/nodes/{nodeId}/applyPolicy',
    tags: ['Nodes'],
    summary: 'Trigger an agent run',
    description:
      'This API allows to trigger an agent run on the target node. Response is a stream of the actual agent run on the node.',
    successDescription: 'Agent output',
  })
  .input(
    z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdFetchData = os
  .route({
    method: 'POST',
    path: '/nodes/{nodeId}/fetchData',
    tags: ['🧩 Data sources'],
    summary: 'Update properties for one node from all data sources',
    description: 'Update properties from all data sources on one nodes. The call is asynchronous.',
    successDescription: 'Data sources reloaded',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdFetchDataDatasourceId = os
  .route({
    method: 'POST',
    path: '/nodes/{nodeId}/fetchData/{datasourceId}',
    tags: ['🧩 Data sources'],
    summary: 'Update properties for one node from a data source',
    description: 'Update properties from a data source on one nodes. The call is asynchronous.',
    successDescription: 'Data sources reloaded',
  })
  .input(
    z.object({
      nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      datasourceId: z.string().meta({ examples: ['test-data-source'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('ReloadOneDatasourceOneNode').meta({ description: 'The id of the action' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdInheritedProperties = os
  .route({
    method: 'GET',
    path: '/nodes/{nodeId}/inheritedProperties',
    tags: ['Nodes'],
    summary: 'Get inherited node properties for a node',
    description: 'This API returns all node properties for a node, including group inherited ones.',
    successDescription: 'Node',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
