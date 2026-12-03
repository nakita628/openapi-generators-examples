import { initTRPC, TRPCError } from '@trpc/server'
import { SandboxUserPersonCreateSchema, SandboxUserPersonSchema } from '../components'

const t = initTRPC.create()

export const sandboxUserPersonRouter = t.router({
  postSandboxUserPerson: t.procedure
    .input(SandboxUserPersonSchema)
    .output(SandboxUserPersonCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
