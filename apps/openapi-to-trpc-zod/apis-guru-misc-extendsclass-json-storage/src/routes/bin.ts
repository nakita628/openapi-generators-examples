import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateStatusSchema, DeleteStatusSchema, UpdateStatusSchema } from '../components'

const t = initTRPC.create()

export const binRouter = t.router({
  postBin: t.procedure.output(CreateStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBinId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBinId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UpdateStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBinId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBinId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UpdateStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
