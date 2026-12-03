import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEnvironmentTemplateVersionInputSchema,
  CreateEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEnvironmentTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
