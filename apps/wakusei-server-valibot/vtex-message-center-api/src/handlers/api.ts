import { os } from '@orpc/server'
import * as v from 'valibot'
import { _200OKSchema } from '../components'

export const postApiMailServicePvtProvidersEmailProviderDkim = os
  .route({
    method: 'POST',
    path: '/api/mail-service/pvt/providers/{EmailProvider}/dkim',
    tags: ['DKIM Configuration'],
    summary: 'Generate DKIM keys',
    description: 'Create DKIM keys for sender that was setup in VTEX mail servers',
  })
  .input(v.object({ EmailProvider: v.optional(v.string(), 'help@valdie.co') }))
  .output(_200OKSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
