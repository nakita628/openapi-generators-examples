import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateServiceTemplateVersionInputSchema,
  UpdateServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
