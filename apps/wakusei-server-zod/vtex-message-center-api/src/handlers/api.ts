import { os } from '@orpc/server'
import * as z from 'zod'
import { _200OKSchema } from '../components'

export const postApiMailServicePvtProvidersEmailProviderDkim = os
  .route({
    method: 'POST',
    path: '/api/mail-service/pvt/providers/{EmailProvider}/dkim',
    tags: ['DKIM Configuration'],
    summary: 'Generate DKIM keys',
    description: 'Create DKIM keys for sender that was setup in VTEX mail servers',
  })
  .input(z.object({ EmailProvider: z.string().default('help@valdie.co') }))
  .output(_200OKSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
