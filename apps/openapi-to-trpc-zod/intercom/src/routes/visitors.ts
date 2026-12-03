import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContactSchema,
  ConvertVisitorRequestSchema,
  UpdateVisitorRequestSchema,
  VisitorSchema,
} from '../components'

const t = initTRPC.create()

export const visitorsRouter = t.router({
  getVisitors: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(VisitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVisitors: t.procedure
    .input(UpdateVisitorRequestSchema)
    .output(VisitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVisitorsConvert: t.procedure
    .input(ConvertVisitorRequestSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
