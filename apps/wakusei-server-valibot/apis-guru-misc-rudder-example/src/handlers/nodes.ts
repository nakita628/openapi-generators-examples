import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      include: v.optional(
        v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
      ),
      query: v.optional(
        v.object({
          composition: v.pipe(
            v.optional(v.picklist(['and', 'or']), 'and'),
            v.description('Boolean operator to use between each  `where` criteria.'),
            v.metadata({ examples: ['and'] }),
          ),
          select: v.pipe(
            v.optional(v.string(), 'node'),
            v.description(
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            ),
          ),
          where: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      attribute: v.pipe(
                        v.string(),
                        v.description('Attribute to compare'),
                        v.metadata({ examples: ['OS'] }),
                      ),
                      comparator: v.pipe(
                        v.string(),
                        v.description('Comparator to use'),
                        v.metadata({ examples: ['eq'] }),
                      ),
                      objectType: v.pipe(
                        v.string(),
                        v.description('Type of the object'),
                        v.metadata({ examples: ['node'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description('Value to compare against'),
                        v.metadata({ examples: ['Linux'] }),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('List of criteria'),
            ),
          ),
        }),
      ),
      where: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  attribute: v.pipe(
                    v.string(),
                    v.description('Attribute to compare'),
                    v.metadata({ examples: ['OS'] }),
                  ),
                  comparator: v.pipe(
                    v.string(),
                    v.description('Comparator to use'),
                    v.metadata({ examples: ['eq'] }),
                  ),
                  objectType: v.pipe(
                    v.string(),
                    v.description('Type of the object'),
                    v.metadata({ examples: ['node'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Value to compare against'),
                    v.metadata({ examples: ['Linux'] }),
                  ),
                }),
              ),
            ),
          ),
          v.description('List of criteria'),
        ),
      ),
      composition: v.optional(
        v.pipe(v.optional(v.picklist(['and', 'or']), 'and'), v.metadata({ examples: ['and'] })),
      ),
      select: v.optional(v.optional(v.string(), 'node')),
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
    v.object({
      include: v.optional(
        v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
      ),
      query: v.optional(
        v.object({
          composition: v.pipe(
            v.optional(v.picklist(['and', 'or']), 'and'),
            v.description('Boolean operator to use between each  `where` criteria.'),
            v.metadata({ examples: ['and'] }),
          ),
          select: v.pipe(
            v.optional(v.string(), 'node'),
            v.description(
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            ),
          ),
          where: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      attribute: v.pipe(
                        v.string(),
                        v.description('Attribute to compare'),
                        v.metadata({ examples: ['OS'] }),
                      ),
                      comparator: v.pipe(
                        v.string(),
                        v.description('Comparator to use'),
                        v.metadata({ examples: ['eq'] }),
                      ),
                      objectType: v.pipe(
                        v.string(),
                        v.description('Type of the object'),
                        v.metadata({ examples: ['node'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description('Value to compare against'),
                        v.metadata({ examples: ['Linux'] }),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('List of criteria'),
            ),
          ),
        }),
      ),
      where: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  attribute: v.pipe(
                    v.string(),
                    v.description('Attribute to compare'),
                    v.metadata({ examples: ['OS'] }),
                  ),
                  comparator: v.pipe(
                    v.string(),
                    v.description('Comparator to use'),
                    v.metadata({ examples: ['eq'] }),
                  ),
                  objectType: v.pipe(
                    v.string(),
                    v.description('Type of the object'),
                    v.metadata({ examples: ['node'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Value to compare against'),
                    v.metadata({ examples: ['Linux'] }),
                  ),
                }),
              ),
            ),
          ),
          v.description('List of criteria'),
        ),
      ),
      composition: v.optional(
        v.pipe(v.optional(v.picklist(['and', 'or']), 'and'), v.metadata({ examples: ['and'] })),
      ),
      select: v.optional(v.optional(v.string(), 'node')),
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
    v.object({
      nodeId: v.pipe(
        v.string(),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
      include: v.optional(
        v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
      ),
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
    v.object({
      nodeId: v.pipe(
        v.string(),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
      mode: v.optional(
        v.pipe(
          v.optional(v.picklist(['move', 'erase']), 'move'),
          v.metadata({ examples: ['move'] }),
        ),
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
    v.object({
      nodeId: v.pipe(
        v.string(),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
