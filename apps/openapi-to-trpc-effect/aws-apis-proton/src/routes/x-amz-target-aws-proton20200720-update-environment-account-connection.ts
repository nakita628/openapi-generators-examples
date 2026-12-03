import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEnvironmentAccountConnectionInputSchema,
  UpdateEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEnvironmentAccountConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEnvironmentAccountConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
