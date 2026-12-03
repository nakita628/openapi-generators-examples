import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const keyRouter = t.router({
  postKey: t.procedure
    .output(
      z.object({
        secret: z.string().meta({ description: 'revoke key' }).exactOptional(),
        status: z.string().meta({ description: 'registered' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKey: t.procedure
    .input(z.object({ email: z.string(), phone: z.string(), code: z.string().exactOptional() }))
    .output(
      z.object({ status: z.string().meta({ description: 'pending or done' }).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeyPK: t.procedure
    .input(z.object({ PK: z.string() }))
    .output(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.string().exactOptional(),
        sub: z
          .string()
          .meta({ description: 'base64safe encoded public signing key' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeyPK: t.procedure
    .input(z.object({ PK: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeyPK: t.procedure
    .input(z.object({ PK: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeyPK: t.procedure
    .input(z.object({ PK: z.string(), secret: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'done' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headKeyPK: t.procedure.input(z.object({ PK: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
