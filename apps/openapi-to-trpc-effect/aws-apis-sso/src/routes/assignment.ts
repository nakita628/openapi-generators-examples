import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const assignmentRouter = t.router({
  getAssignmentRolesXAmzSsoBearerTokenAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_token: Schema.optionalKey(Schema.String),
          max_result: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          account_id: Schema.String,
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccountRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssignmentAccountsXAmzSsoBearerToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_token: Schema.optionalKey(Schema.String),
          max_result: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
