import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationSecretSchema } from '../components'

const t = initTRPC.create()

export const SecretRouter = t.router({
  getSecretSecretId: t.procedure
    .input(v.object({ SecretId: v.string() }))
    .output(ApplicationSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretSecretId: t.procedure
    .input(v.object({ SecretId: v.string() }))
    .output(ApplicationSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretSecretId: t.procedure.input(v.object({ SecretId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
