import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImportStatusSchema } from '../components'

const t = initTRPC.create()

export const importRouter = t.router({
  getImportSubscribers: t.procedure
    .output(v.partial(v.object({ data: ImportStatusSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportSubscribers: t.procedure
    .output(v.partial(v.object({ data: ImportStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportSubscribers: t.procedure
    .output(v.partial(v.object({ data: ImportStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportSubscribersLogs: t.procedure
    .output(v.partial(v.object({ data: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
