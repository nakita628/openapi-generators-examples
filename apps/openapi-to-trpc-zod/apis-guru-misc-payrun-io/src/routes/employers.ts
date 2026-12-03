import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmployerSchema, LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const EmployersRouter = t.router({
  getEmployers: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmployers: t.procedure
    .input(EmployerSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersSummary: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmployersTagTagId: t.procedure
    .input(z.object({ TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersTags: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmployersEffectiveDate: t.procedure
    .input(z.object({ EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersEffectiveDateSummary: t.procedure
    .input(z.object({ EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
