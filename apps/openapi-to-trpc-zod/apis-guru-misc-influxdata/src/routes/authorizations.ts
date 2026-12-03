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
        description: z
          .string()
          .meta({ description: 'A description of the token.' })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({
            description:
              'If inactive the token is inactive and requests using the token will be rejected.',
          })
          .exactOptional(),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
