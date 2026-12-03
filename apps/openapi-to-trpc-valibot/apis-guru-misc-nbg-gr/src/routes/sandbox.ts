import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SandboxRequestSchema, SandboxSchema } from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  putSandbox: t.procedure.input(SandboxSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSandbox: t.procedure
    .input(SandboxRequestSchema)
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxId: t.procedure
    .input(v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxId: t.procedure
    .input(v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
