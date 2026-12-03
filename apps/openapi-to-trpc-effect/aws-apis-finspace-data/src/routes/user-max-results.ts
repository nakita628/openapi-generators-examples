import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const userMaxResultsRouter = t.router({
  getUserMaxResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
