import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateServiceTemplateVersionInputSchema,
  CreateServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
