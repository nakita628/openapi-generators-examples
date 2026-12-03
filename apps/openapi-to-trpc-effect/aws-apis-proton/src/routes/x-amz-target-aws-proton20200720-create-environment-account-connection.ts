import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEnvironmentAccountConnectionInputSchema,
  CreateEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentAccountConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEnvironmentAccountConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
