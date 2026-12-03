import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDomainContactPrivacyRequestSchema,
  UpdateDomainContactPrivacyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacy: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDomainContactPrivacyRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDomainContactPrivacyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
