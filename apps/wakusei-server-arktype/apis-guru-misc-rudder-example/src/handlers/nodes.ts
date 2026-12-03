import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'include?': type('string'),
      'query?': type({
        'composition?': type("'and' | 'or'").describe(
          'Boolean operator to use between each  `where` criteria.',
        ),
        'select?': type('string').describe(
          'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
        ),
        'where?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'attribute?': type('string').describe('Attribute to compare'),
                'comparator?': type('string').describe('Comparator to use'),
                'objectType?': type('string').describe('Type of the object'),
                'value?': type('string').describe('Value to compare against'),
              }),
            ).array(),
          )
          .describe('List of criteria'),
      }),
      'where?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'attribute?': type('string').describe('Attribute to compare'),
              'comparator?': type('string').describe('Comparator to use'),
              'objectType?': type('string').describe('Type of the object'),
              'value?': type('string').describe('Value to compare against'),
            }),
          ).array(),
        )
        .describe('List of criteria'),
      'composition?': type("'and' | 'or'"),
      'select?': type('string'),
    }),
  )
  .output(
    type({
      action: type("'listAcceptedNodes'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'createNode'").describe('The id of the action'),
      data: type({
        created: type(type('string').describe('created nodes ID')).array(),
        failed: type(type('string').describe('failed nodes ID')).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'applyPolicyAllNodes'").describe('The id of the action'),
      data: type(
        type({
          'hostname?': type('string').describe('Node hostname'),
          'id?': type('string').describe('Rudder id of the node'),
          'result?': type('string').describe('Result or policy application trigger'),
        }),
      ).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      'include?': type('string'),
      'query?': type({
        'composition?': type("'and' | 'or'").describe(
          'Boolean operator to use between each  `where` criteria.',
        ),
        'select?': type('string').describe(
          'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
        ),
        'where?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'attribute?': type('string').describe('Attribute to compare'),
                'comparator?': type('string').describe('Comparator to use'),
                'objectType?': type('string').describe('Type of the object'),
                'value?': type('string').describe('Value to compare against'),
              }),
            ).array(),
          )
          .describe('List of criteria'),
      }),
      'where?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'attribute?': type('string').describe('Attribute to compare'),
              'comparator?': type('string').describe('Comparator to use'),
              'objectType?': type('string').describe('Type of the object'),
              'value?': type('string').describe('Value to compare against'),
            }),
          ).array(),
        )
        .describe('List of criteria'),
      'composition?': type("'and' | 'or'"),
      'select?': type('string'),
    }),
  )
  .output(
    type({
      action: type("'listPendingNodes'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      nodeId: type('string'),
      'status?': type("'accepted' | 'refused'").describe('New status of the pending node'),
    }),
  )
  .output(
    type({
      action: type("'changePendingNodeStatus'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ ids: type('string') }))
  .output(
    type({
      action: type("'getNodesStatus'").describe('The id of the action'),
      data: type({
        nodes: type(
          type({
            id: type('string').describe('Unique id of the node'),
            status: type("'pending' | 'accepted' | 'deleted' | 'unknown'").describe(
              'Status of the node',
            ),
          }),
        )
          .array()
          .describe('List of nodeId and associated status'),
      }).describe('List of nodeId and associated status'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ nodeId: type('string'), 'include?': type('string') }))
  .output(
    type({
      action: type("'nodeDetails'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      nodeId: type('string'),
      'agentKey?': AgentKeySchema,
      'policyMode?': type("'audit' | 'enforce' | 'default'").describe(
        'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
      ),
      'properties?': type(
        type({
          name: type('string').describe('Property name'),
          value: type('unknown').describe('Property value (can be a string or JSON object)'),
        }),
      ).array(),
      'state?': type(
        "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
      ).describe(
        'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
      ),
    }),
  )
  .output(
    type({
      action: type("'updateNode'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ nodeId: type('string'), 'mode?': type("'move' | 'erase'") }))
  .output(
    type({
      action: type("'deleteNode'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ nodeId: type('string') }))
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
  .input(type({ nodeId: type('string') }))
  .output(
    type({
      action: type("'ReloadAllDatasourcesOneNode'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ nodeId: type('string'), datasourceId: type('string') }))
  .output(
    type({
      action: type("'ReloadOneDatasourceOneNode'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ nodeId: type('string') }))
  .output(
    type({
      action: type("'nodeInheritedProperties'").describe('The id of the action'),
      data: type(NodeInheritedPropertiesSchema)
        .array()
        .describe('Information about the node inherited properties'),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
