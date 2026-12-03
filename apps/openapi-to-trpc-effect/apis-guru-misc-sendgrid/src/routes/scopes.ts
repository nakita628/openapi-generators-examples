import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const scopesRouter = t.router({
  getScopes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopes: Schema.Array(Schema.String)
            .check(Schema.isUnique())
            .annotate({ description: 'The list of scopes for which this user has access.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopesRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(Schema.String.annotate({ description: "Teammate's email" })),
            first_name: Schema.optionalKey(
              Schema.String.annotate({ description: "Teammate's first name" }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Request ID' }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.annotate({ description: "Teammate's last name" }),
            ),
            scope_group_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of group of scopes associated to page teammate is requesting access to',
              }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ description: "Teammate's username" }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopesRequestsRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ request_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopesRequestsRequestIdApprove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ request_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_group_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of feature teammate will be given access to',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
