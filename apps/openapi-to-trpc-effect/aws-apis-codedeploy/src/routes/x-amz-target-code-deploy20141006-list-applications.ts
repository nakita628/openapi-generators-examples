import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListApplicationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListApplicationsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListApplicationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
