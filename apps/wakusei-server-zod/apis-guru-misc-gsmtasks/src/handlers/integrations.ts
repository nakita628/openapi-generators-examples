import { os } from '@orpc/server'
import * as z from 'zod'

export const postIntegrations = os
  .route({ method: 'POST', path: '/integrations/', tags: ['integrations'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      id: z.uuid().meta({ readOnly: true }),
      name: z.string().max(200),
      notes: z.string().exactOptional(),
      user: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
