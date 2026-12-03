import { initTRPC, TRPCError } from '@trpc/server'
import { ListSourceCredentialsInputSchema, ListSourceCredentialsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListSourceCredentialsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListSourceCredentials: t.procedure
    .input(ListSourceCredentialsInputSchema)
    .output(ListSourceCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
