import { os } from '@orpc/server'
import * as z from 'zod'
import { CertificateSchema } from '../components'

export const getCertificateType = os
  .route({
    method: 'GET',
    path: '/certificate/{type}',
    tags: ['Authentication'],
    summary: 'Get the latest certificate of a type',
    successDescription: 'Successful GET on Certificate resource',
  })
  .input(z.object({ type: z.string(), expand: z.string().exactOptional() }))
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
