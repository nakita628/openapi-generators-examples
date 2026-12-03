import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const clipsRouter = t.router({
  getClipsPid: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
