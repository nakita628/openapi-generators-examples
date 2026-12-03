import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FaxGetResponseSchema, FaxListResponseSchema, FaxSendRequestSchema } from '../components'

const t = initTRPC.create()

export const faxRouter = t.router({
  getFaxFaxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fax_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FaxGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxFaxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fax_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxFilesFaxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fax_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FaxListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxSend: t.procedure
    .input(Schema.toStandardSchemaV1(FaxSendRequestSchema))
    .output(Schema.toStandardSchemaV1(FaxGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
