import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetemailinfo = os
  .route({
    method: 'GET',
    path: '/getemailinfo',
    tags: ['Email Address Information'],
    summary: 'Gets email validation information for an email address',
    description: 'Get email validation information and other demographics for an email address.',
    successDescription: 'Email validation and demographic information',
  })
  .input(z.object({ license: z.string(), email: z.string() }))
  .output(
    z.object({
      Code: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Email: z.string().exactOptional(),
      Geolocation: z.string().exactOptional(),
      Info: z.string().exactOptional(),
      IsDisposable: z.string().exactOptional(),
      IsEducational: z.string().exactOptional(),
      IsGeneric: z.string().exactOptional(),
      IsGovernment: z.string().exactOptional(),
      IsOrganizational: z.string().exactOptional(),
      IsVulgar: z.string().exactOptional(),
      Response: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
