import { os } from '@orpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

export const getClipsPid = os
  .route({
    method: 'GET',
    path: '/clips/{pid}',
    tags: ['Episodes'],
    summary: 'Get Clips',
    description: 'Get Clips',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
