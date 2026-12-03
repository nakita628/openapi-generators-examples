import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EventSchema, VirtualCircuitSchema, VirtualCircuitUpdateInputSchema } from '../components'

const t = initTRPC.create()

export const virtualCircuitsRouter = t.router({
  getVirtualCircuitsIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualCircuitsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualCircuitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualCircuitsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          body: VirtualCircuitUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualCircuitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualCircuitsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualCircuitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
