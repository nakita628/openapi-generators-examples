import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToken: t.procedure.output(Schema.toStandardSchemaV1(NetlicensingSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokenTokenNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokenTokenNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
