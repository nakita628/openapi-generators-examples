import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const atozRouter = t.router({
  getAtozLetterProgrammes: t.procedure
    .input(
      z.object({
        letter: z.string().regex(/[a-z](0-9)/),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        initial_child_count: z.int().min(1).max(4).default(4),
        sort: z.literal('title'),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
