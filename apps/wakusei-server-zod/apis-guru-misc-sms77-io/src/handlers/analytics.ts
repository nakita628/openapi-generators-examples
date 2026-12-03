import { os } from '@orpc/server'
import * as z from 'zod'

export const getAnalytics = os
  .route({ method: 'GET', path: '/analytics', tags: ['analytics'] })
  .input(
    z.object({
      start: z.string().exactOptional(),
      end: z.string().exactOptional(),
      label: z.string().exactOptional(),
      subaccounts: z.string().exactOptional(),
      group_by: z.enum(['date', 'label', 'subaccount', 'country']).exactOptional(),
    }),
  )
  .output(
    z.object({
      date: z.string().exactOptional(),
      direct: z.int().exactOptional(),
      economy: z.int().exactOptional(),
      hlr: z.int().exactOptional(),
      inbound: z.int().exactOptional(),
      mnp: z.int().exactOptional(),
      usage_eur: z.float32().exactOptional(),
      voice: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
