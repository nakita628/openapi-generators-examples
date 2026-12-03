import { os } from '@orpc/server'
import * as v from 'valibot'
import { CertificateSchema } from '../components'

export const getCertificateType = os
  .route({
    method: 'GET',
    path: '/certificate/{type}',
    tags: ['Authentication'],
    summary: 'Get the latest certificate of a type',
    successDescription: 'Successful GET on Certificate resource',
  })
  .input(v.object({ type: v.string(), expand: v.optional(v.string()) }))
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
