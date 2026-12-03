import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const servicesRouter = t.router({
  postServicesCollector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_identifiant: Schema.String,
          collector_key: Schema.String,
          invoice: Schema.instanceOf(File),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesViesSiren: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ siren: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
