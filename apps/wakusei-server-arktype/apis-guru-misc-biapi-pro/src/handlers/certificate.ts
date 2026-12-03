import { os } from '@orpc/server'
import { type } from 'arktype'
import { CertificateSchema } from '../components'

export const getCertificateType = os
  .route({
    method: 'GET',
    path: '/certificate/{type}',
    tags: ['Authentication'],
    summary: 'Get the latest certificate of a type',
    successDescription: 'Successful GET on Certificate resource',
  })
  .input(type({ type: type('string'), 'expand?': type('string') }))
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
