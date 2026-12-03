import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasServiceTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceTypeRouter = t.router({
  getDbaasServiceType: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dbaas-service-types': Schema.optionalKey(Schema.Array(DbaasServiceTypeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasServiceTypeServiceTypeName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'service-type-name': Schema.String })))
    .output(Schema.toStandardSchemaV1(DbaasServiceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
