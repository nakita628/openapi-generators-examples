import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scopesRouter = t.router({
  getScopes: t.procedure
    .output(
      z.object({
        scopes: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The list of scopes for which this user has access.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopesRequests: t.procedure
    .input(
      z.object({
        limit: z.int().default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
          first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
          id: z.int().meta({ description: 'Request ID' }).exactOptional(),
          last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
          scope_group_name: z
            .string()
            .meta({
              description:
                'Name of group of scopes associated to page teammate is requesting access to',
            })
            .exactOptional(),
          username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopesRequestsRequestId: t.procedure
    .input(z.object({ request_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopesRequestsRequestIdApprove: t.procedure
    .input(z.object({ request_id: z.string() }))
    .output(
      z.object({
        scope_group_name: z
          .string()
          .meta({ description: 'name of feature teammate will be given access to' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
