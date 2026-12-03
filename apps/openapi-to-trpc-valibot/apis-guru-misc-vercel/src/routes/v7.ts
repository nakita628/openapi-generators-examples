import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v7Router = t.router({
  putV7Certs: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        ca: v.pipe(v.string(), v.description('The certificate authority')),
        cert: v.pipe(v.string(), v.description('The certificate')),
        key: v.pipe(v.string(), v.description('The certificate key')),
        skipValidation: v.optional(
          v.pipe(v.boolean(), v.description('Skip validation of the certificate')),
        ),
      }),
    )
    .output(
      v.object({
        autoRenew: v.boolean(),
        cns: v.array(v.string()),
        createdAt: v.number(),
        expiresAt: v.number(),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV7Certs: t.procedure
    .input(
      v.partial(
        v.object({
          teamId: v.string(),
          cns: v.pipe(
            v.array(v.string()),
            v.description('The common names the cert should be issued for'),
          ),
        }),
      ),
    )
    .output(
      v.object({
        autoRenew: v.boolean(),
        cns: v.array(v.string()),
        createdAt: v.number(),
        expiresAt: v.number(),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV7CertsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The cert id')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        autoRenew: v.boolean(),
        cns: v.array(v.string()),
        createdAt: v.number(),
        expiresAt: v.number(),
        id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV7CertsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The cert id to remove')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
