import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetClusterSessionCredentialsInputSchema,
  GetClusterSessionCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetClusterSessionCredentialsRouter = t.router({
  postXAmzTargetElasticMapReduceGetClusterSessionCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(GetClusterSessionCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(GetClusterSessionCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
