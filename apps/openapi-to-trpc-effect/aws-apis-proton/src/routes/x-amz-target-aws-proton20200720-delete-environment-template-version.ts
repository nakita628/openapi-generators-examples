import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEnvironmentTemplateVersionInputSchema,
  DeleteEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEnvironmentTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteEnvironmentTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
