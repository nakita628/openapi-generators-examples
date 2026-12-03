import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAssociationStatusRequestSchema,
  UpdateAssociationStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateAssociationStatusRouter = t.router({
  postXAmzTargetAmazonSSMUpdateAssociationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAssociationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAssociationStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
