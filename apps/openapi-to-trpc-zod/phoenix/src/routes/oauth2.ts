import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2IdpNameLogin: t.procedure
    .input(
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
        returnUrl: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2IdpNameLogin: t.procedure
    .input(
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
        returnUrl: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2IdpNameTokens: t.procedure
    .input(
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
        state: z.string(),
        code: z.union([z.string(), z.null()]).exactOptional(),
        error: z.union([z.string(), z.null()]).exactOptional(),
        error_description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
