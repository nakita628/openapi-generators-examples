import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClaimResponseSchema, JSONDurationSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrgOrgIDOidcCustomClaims: t.procedure
    .input(z.object({ orgID: z.uuid() }))
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIDOidcCustomClaims: t.procedure
    .input(z.object({ orgID: z.uuid(), claims: z.string() }))
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgOrgIDOidcCustomClaims: t.procedure
    .input(
      z.object({
        orgID: z.uuid(),
        audience: z.array(z.string()).exactOptional(),
        ttl: JSONDurationSchema.exactOptional(),
      }),
    )
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(z.object({ orgID: z.uuid(), projectID: z.uuid() }))
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(z.object({ orgID: z.uuid(), projectID: z.uuid(), claims: z.string() }))
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(
      z.object({
        orgID: z.uuid(),
        projectID: z.uuid(),
        audience: z.array(z.string()).exactOptional(),
        ttl: JSONDurationSchema.exactOptional(),
      }),
    )
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
