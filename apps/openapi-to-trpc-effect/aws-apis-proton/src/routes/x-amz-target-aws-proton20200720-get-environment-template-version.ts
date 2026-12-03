import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEnvironmentTemplateVersionInputSchema,
  GetEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(GetEnvironmentTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(GetEnvironmentTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
