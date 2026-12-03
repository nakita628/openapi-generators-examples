import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDefaultMailDomainRequestSchema,
  UpdateDefaultMailDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateDefaultMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateDefaultMailDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDefaultMailDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDefaultMailDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
