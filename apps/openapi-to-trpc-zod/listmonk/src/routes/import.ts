import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImportStatusSchema } from '../components'

const t = initTRPC.create()

export const importRouter = t.router({
  getImportSubscribers: t.procedure
    .output(z.object({ data: ImportStatusSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportSubscribers: t.procedure
    .output(z.object({ data: ImportStatusSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportSubscribers: t.procedure
    .output(z.object({ data: ImportStatusSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportSubscribersLogs: t.procedure
    .output(z.object({ data: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
