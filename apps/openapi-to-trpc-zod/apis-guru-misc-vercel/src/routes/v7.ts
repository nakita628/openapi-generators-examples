import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v7Router = t.router({
  putV7Certs: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        ca: z.string().meta({ description: 'The certificate authority' }),
        cert: z.string().meta({ description: 'The certificate' }),
        key: z.string().meta({ description: 'The certificate key' }),
        skipValidation: z
          .boolean()
          .meta({ description: 'Skip validation of the certificate' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        autoRenew: z.boolean(),
        cns: z.array(z.string()),
        createdAt: z.number(),
        expiresAt: z.number(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV7Certs: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        cns: z
          .array(z.string())
          .meta({ description: 'The common names the cert should be issued for' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        autoRenew: z.boolean(),
        cns: z.array(z.string()),
        createdAt: z.number(),
        expiresAt: z.number(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV7CertsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The cert id' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        autoRenew: z.boolean(),
        cns: z.array(z.string()),
        createdAt: z.number(),
        expiresAt: z.number(),
        id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV7CertsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The cert id to remove' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
