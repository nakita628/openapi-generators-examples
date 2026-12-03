import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteServiceTemplateVersionInputSchema,
  DeleteServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteServiceTemplateVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceTemplateVersionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
