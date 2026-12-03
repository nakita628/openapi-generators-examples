import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptEnvironmentAccountConnectionInputSchema,
  AcceptEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnection: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptEnvironmentAccountConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(AcceptEnvironmentAccountConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
