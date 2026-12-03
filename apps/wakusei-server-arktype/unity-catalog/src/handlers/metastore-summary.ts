import { os } from '@orpc/server'
import { GetMetastoreSummaryResponseSchema } from '../components'

export const getMetastoreSummary = os
  .route({
    method: 'GET',
    path: '/metastore_summary',
    tags: ['Metastores'],
    summary: 'Get metastore summary',
    description:
      'Gets information about the metastore hosted by this Unity Catalog service (currently the service hosts only one metastore)\n',
    successDescription: 'The metastore summary was successfully retrieved.',
  })
  .output(GetMetastoreSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
