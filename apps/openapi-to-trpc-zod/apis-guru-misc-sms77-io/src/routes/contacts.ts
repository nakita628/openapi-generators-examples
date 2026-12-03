import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      z.object({
        action: z.literal('read'),
        json: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
      }),
    )
    .output(z.string().meta({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      z.object({
        action: z.enum(['del', 'write']),
        json: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
        id: z.string().exactOptional(),
        nick: z.string().exactOptional(),
        empfaenger: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .output(z.string().meta({ examples: [152] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
