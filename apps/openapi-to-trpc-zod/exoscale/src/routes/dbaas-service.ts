import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasServiceCommonSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceRouter = t.router({
  getDbaasService: t.procedure
    .output(z.object({ 'dbaas-services': z.array(DbaasServiceCommonSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasServiceName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
