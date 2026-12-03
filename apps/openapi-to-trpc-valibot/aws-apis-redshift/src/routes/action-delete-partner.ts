import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeletePartnerRouter = t.router({
  getActionDeletePartner: t.procedure
    .input(
      v.object({
        AccountId: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
        ClusterIdentifier: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-]+$/), v.maxCodePoints(63)),
        DatabaseName: v.pipe(
          v.string(),
          v.regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u),
          v.maxCodePoints(127),
        ),
        PartnerName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_]+$/), v.maxCodePoints(255)),
        Action: v.literal('DeletePartner'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePartner: t.procedure
    .input(v.object({ Action: v.literal('DeletePartner'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
