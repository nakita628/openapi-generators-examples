import { os } from '@orpc/server'
import * as z from 'zod'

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
  .output(z.object({ certificate: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
