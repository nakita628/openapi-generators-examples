import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEnvironmentAccountConnectionInputSchema,
  GetEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironmentAccountConnection: t.procedure
    .input(Schema.toStandardSchemaV1(GetEnvironmentAccountConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(GetEnvironmentAccountConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
