import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteResourcesByExternalIdInputSchema,
  DeleteResourcesByExternalIdOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourcesByExternalIdInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteResourcesByExternalIdOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
