import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../components'

export const getRemoteInfo = os
  .route({
    method: 'GET',
    path: '/_remote/info',
    tags: ['cluster'],
    summary: 'Get remote cluster information',
    description:
      'Get information about configured remote clusters.\nThe API returns connection and endpoint information keyed by the configured remote cluster alias.\n\n> info\n> This API returns information that reflects current state on the local cluster.\n> The `connected` field does not necessarily reflect whether a remote cluster is down or unavailable, only whether there is currently an open connection to it.\n> Elasticsearch does not spontaneously try to reconnect to a disconnected remote cluster.\n> To trigger a reconnection, attempt a cross-cluster search, ES|QL cross-cluster search, or try the [resolve cluster endpoint](https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-indices-resolve-cluster).\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(type({ '[string]': ClusterRemoteInfoClusterRemoteInfoSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
