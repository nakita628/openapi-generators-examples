import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Client2Schema, ClientSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            token: Schema.String.annotate({
              description: 'A JWT that represents the active client.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsClientIdRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Client2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
