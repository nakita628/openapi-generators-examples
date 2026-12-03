import { initTRPC, TRPCError } from '@trpc/server'
import { IdentityValidationSchema, IdentityValidationWritableSchema } from '../components'

const t = initTRPC.create()

export const identityValidationRouter = t.router({
  postIdentityValidation: t.procedure
    .input(IdentityValidationWritableSchema)
    .output(IdentityValidationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
