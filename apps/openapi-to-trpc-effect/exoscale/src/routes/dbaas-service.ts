import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasServiceCommonSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceRouter = t.router({
  getDbaasService: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dbaas-services': Schema.optionalKey(Schema.Array(DbaasServiceCommonSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasServiceName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
