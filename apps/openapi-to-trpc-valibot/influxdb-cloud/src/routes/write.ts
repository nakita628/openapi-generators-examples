import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WritePrecisionSchema } from '../components'

const t = initTRPC.create()

export const writeRouter = t.router({
  postWrite: t.procedure
    .input(
      v.object({
        org: v.pipe(v.string(), v.description('The organization name or ID.')),
        orgID: v.optional(v.string()),
        bucket: v.pipe(v.string(), v.description('The bucket name or ID.')),
        precision: v.optional(WritePrecisionSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
