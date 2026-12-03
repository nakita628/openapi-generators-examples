import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ImportSourceCredentialsInputSchema,
  ImportSourceCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ImportSourceCredentialsRouter = t.router({
  postXAmzTargetCodeBuild20161006ImportSourceCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(ImportSourceCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(ImportSourceCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
