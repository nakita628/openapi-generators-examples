import { os } from '@orpc/server'
import { type } from 'arktype'
import { NodeListResultSchema, NodeSchema } from '../components'

export const getInfraNodes = os
  .route({
    method: 'GET',
    path: '/infra/nodes',
    tags: ['Infrastructure'],
    summary: 'List nodes',
    description:
      'Get list of infrastructure nodes. Only admin users can retrieve this information.',
  })
  .output(NodeListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfraNodesId = os
  .route({
    method: 'GET',
    path: '/infra/nodes/{id}',
    tags: ['Infrastructure'],
    summary: 'Show node details',
    description:
      'Get details of infrastructure nodes. Only admin users can get this information. The proxy id is\nrequired for adding a data source for selecting appropriate proxy node to add the data source.',
  })
  .input(type({ id: type('string') }))
  .output(NodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
