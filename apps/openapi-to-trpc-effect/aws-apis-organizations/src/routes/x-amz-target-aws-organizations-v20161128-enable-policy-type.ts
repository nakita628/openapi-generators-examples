import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnablePolicyTypeRequestSchema, EnablePolicyTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128EnablePolicyTypeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128EnablePolicyType: t.procedure
    .input(Schema.toStandardSchemaV1(EnablePolicyTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(EnablePolicyTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
