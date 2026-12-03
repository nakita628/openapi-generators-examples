import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserRequestEntitySchema } from '../components'

const t = initTRPC.create()

export const userRequestsRouter = t.router({
  getUserRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRequestEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRequests: t.procedure
    .output(Schema.toStandardSchemaV1(UserRequestEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(UserRequestEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
