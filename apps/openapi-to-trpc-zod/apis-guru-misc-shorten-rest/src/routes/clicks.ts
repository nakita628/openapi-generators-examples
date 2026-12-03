import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClickModelPgSchema, ClicksFilterModelSchema, GetClicksModelSchema } from '../components'

const t = initTRPC.create()

export const clicksRouter = t.router({
  getClicks: t.procedure
    .input(
      z.object({
        continueFrom: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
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
