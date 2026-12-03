import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDomainNameserversRequestSchema,
  UpdateDomainNameserversResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515UpdateDomainNameserversRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515UpdateDomainNameservers: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDomainNameserversRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDomainNameserversResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
