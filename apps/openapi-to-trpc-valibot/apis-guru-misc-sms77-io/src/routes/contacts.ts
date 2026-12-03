import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      v.object({
        action: v.literal('read'),
        json: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: ['"1";"Tommy Tester";"0049179876543210"'] })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      v.object({
        action: v.picklist(['del', 'write']),
        json: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
        id: v.optional(v.string()),
        nick: v.optional(v.string()),
        empfaenger: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: [152] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
