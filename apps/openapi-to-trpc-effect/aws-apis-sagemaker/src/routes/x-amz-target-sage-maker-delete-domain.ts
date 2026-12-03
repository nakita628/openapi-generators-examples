import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDomainRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteDomainRouter = t.router({
  postXAmzTargetSageMakerDeleteDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDomainRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
