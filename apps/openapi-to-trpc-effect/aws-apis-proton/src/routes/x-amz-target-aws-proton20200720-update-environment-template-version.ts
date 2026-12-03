import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEnvironmentTemplateVersionInputSchema,
  UpdateEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEnvironmentTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEnvironmentTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
