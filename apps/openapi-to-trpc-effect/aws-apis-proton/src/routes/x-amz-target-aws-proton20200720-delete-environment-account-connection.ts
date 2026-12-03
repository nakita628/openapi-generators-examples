import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEnvironmentAccountConnectionInputSchema,
  DeleteEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEnvironmentAccountConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteEnvironmentAccountConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
