import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAuthorizersResponseSchema } from '../components'

const t = initTRPC.create()

export const authorizersRouter = t.router({
  getAuthorizers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/]+={0,2}/),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          isAscendingOrder: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INACTIVE'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAuthorizersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
