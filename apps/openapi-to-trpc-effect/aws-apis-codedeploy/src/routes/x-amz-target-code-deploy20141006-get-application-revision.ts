import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetApplicationRevisionInputSchema,
  GetApplicationRevisionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetApplicationRevisionRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetApplicationRevision: t.procedure
    .input(Schema.toStandardSchemaV1(GetApplicationRevisionInputSchema))
    .output(Schema.toStandardSchemaV1(GetApplicationRevisionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
