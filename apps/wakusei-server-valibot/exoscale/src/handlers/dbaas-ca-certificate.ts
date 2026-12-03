import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDbaasCaCertificate = os
  .route({
    method: 'GET',
    path: '/dbaas-ca-certificate',
    tags: ['dbaas'],
    summary: 'Get DBaaS CA Certificate',
    description:
      'Returns a CA Certificate required to reach a DBaaS service through a TLS-protected connection.',
    successDescription: '200',
  })
  .output(v.partial(v.object({ certificate: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
