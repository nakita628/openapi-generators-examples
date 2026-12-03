import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
} from '../components'

const t = initTRPC.create()

export const authorizationsRouter = t.router({
  getAuthorizations: t.procedure
    .input(
      v.partial(
        v.object({
          userID: v.string(),
          user: v.string(),
          orgID: v.string(),
          org: v.string(),
          token: v.string(),
        }),
      ),
    )
    .output(AuthorizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizations: t.procedure
    .input(AuthorizationPostRequestSchema)
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthorizationsAuthID: t.procedure
    .input(v.object({ authID: v.string() }))
    .output(AuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorizationsAuthID: t.procedure.input(v.object({ authID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthorizationsAuthID: t.procedure
    .input(
      v.object({
        authID: v.string(),
        status: v.pipe(
          v.optional(v.picklist(['active', 'inactive']), 'active'),
          v.description(
            'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the token.'))),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
