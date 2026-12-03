import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
} from '../components'

const t = initTRPC.create()

export const authorizationsRouter = t.router({
  getAuthorizations: t.procedure
    .input(
      z.object({
        userID: z.string().exactOptional(),
        user: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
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
    .input(z.object({ authID: z.string() }))
    .output(AuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorizationsAuthID: t.procedure.input(z.object({ authID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthorizationsAuthID: t.procedure
    .input(
      z.object({
        authID: z.string(),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({
            description:
              'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the token.' })
          .exactOptional(),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
