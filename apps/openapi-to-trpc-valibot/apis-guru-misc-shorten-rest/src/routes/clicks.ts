import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClickModelPgSchema, ClicksFilterModelSchema, GetClicksModelSchema } from '../components'

const t = initTRPC.create()

export const clicksRouter = t.router({
  getClicks: t.procedure
    .input(
      v.object({
        continueFrom: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
      }),
    )
    .output(GetClicksModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClicksPg: t.procedure
    .input(ClicksFilterModelSchema)
    .output(ClickModelPgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
