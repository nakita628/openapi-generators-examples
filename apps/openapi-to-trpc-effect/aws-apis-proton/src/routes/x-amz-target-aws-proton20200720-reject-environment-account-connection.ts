import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RejectEnvironmentAccountConnectionInputSchema,
  RejectEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnection: t.procedure
    .input(Schema.toStandardSchemaV1(RejectEnvironmentAccountConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(RejectEnvironmentAccountConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
