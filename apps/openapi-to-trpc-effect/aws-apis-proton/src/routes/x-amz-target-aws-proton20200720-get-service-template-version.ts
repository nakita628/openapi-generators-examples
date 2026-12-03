import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetServiceTemplateVersionInputSchema,
  GetServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
