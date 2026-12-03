import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSecretSchema } from '../components'

const t = initTRPC.create()

export const SecretRouter = t.router({
  getSecretSecretId: t.procedure
    .input(z.object({ SecretId: z.string() }))
    .output(ApplicationSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretSecretId: t.procedure
    .input(z.object({ SecretId: z.string() }))
    .output(ApplicationSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretSecretId: t.procedure.input(z.object({ SecretId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
