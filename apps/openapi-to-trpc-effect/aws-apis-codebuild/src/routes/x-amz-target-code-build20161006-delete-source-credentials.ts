import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSourceCredentialsInputSchema,
  DeleteSourceCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteSourceCredentialsRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteSourceCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSourceCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteSourceCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
