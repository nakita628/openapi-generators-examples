import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSourceCredentialsInputSchema, ListSourceCredentialsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListSourceCredentialsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListSourceCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(ListSourceCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(ListSourceCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
