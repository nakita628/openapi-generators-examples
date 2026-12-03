import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { As2StationEntitySchema } from '../components'

const t = initTRPC.create()

export const as2StationsRouter = t.router({
  getAs2Stations: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(As2StationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAs2Stations: t.procedure.output(As2StationEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAs2StationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(As2StationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAs2StationsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAs2StationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(As2StationEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
