import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const scopesRouter = t.router({
  getScopes: t.procedure
    .output(
      v.object({
        scopes: v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The list of scopes for which this user has access.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopesRequests: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.description("Teammate's email")),
            first_name: v.pipe(v.string(), v.description("Teammate's first name")),
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Request ID')),
            last_name: v.pipe(v.string(), v.description("Teammate's last name")),
            scope_group_name: v.pipe(
              v.string(),
              v.description(
                'Name of group of scopes associated to page teammate is requesting access to',
              ),
            ),
            username: v.pipe(v.string(), v.description("Teammate's username")),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopesRequestsRequestId: t.procedure
    .input(v.object({ request_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopesRequestsRequestIdApprove: t.procedure
    .input(v.object({ request_id: v.string() }))
    .output(
      v.partial(
        v.object({
          scope_group_name: v.pipe(
            v.string(),
            v.description('name of feature teammate will be given access to'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
