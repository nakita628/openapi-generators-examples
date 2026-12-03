import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DataExtractsEventResponseSchema, DataExtractsUserDataResponseSchema } from '../components'

const t = initTRPC.create()

export const dataExtractsRouter = t.router({
  getDataExtractsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String, fromDate: Schema.String, toDate: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExtractsEventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataExtractsUserData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fromDate: Schema.String, loginName: Schema.String, toDate: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExtractsUserDataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
