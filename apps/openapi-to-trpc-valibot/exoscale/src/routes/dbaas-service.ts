import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasServiceCommonSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceRouter = t.router({
  getDbaasService: t.procedure
    .output(v.partial(v.object({ 'dbaas-services': v.array(DbaasServiceCommonSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasServiceName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
