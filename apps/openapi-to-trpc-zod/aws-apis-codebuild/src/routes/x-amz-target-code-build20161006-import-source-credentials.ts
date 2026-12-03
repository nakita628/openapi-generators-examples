import { initTRPC, TRPCError } from '@trpc/server'
import {
  ImportSourceCredentialsInputSchema,
  ImportSourceCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ImportSourceCredentialsRouter = t.router({
  postXAmzTargetCodeBuild20161006ImportSourceCredentials: t.procedure
    .input(ImportSourceCredentialsInputSchema)
    .output(ImportSourceCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
