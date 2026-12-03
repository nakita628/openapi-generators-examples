import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const programmesRouter = t.router({
  getProgrammesPid: t.procedure
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        initial_child_count: z.int().min(1).max(4).default(4),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProgrammesPidEpisodes: t.procedure
    .input(
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        initial_child_count: z.int().min(1).max(4).default(4),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
