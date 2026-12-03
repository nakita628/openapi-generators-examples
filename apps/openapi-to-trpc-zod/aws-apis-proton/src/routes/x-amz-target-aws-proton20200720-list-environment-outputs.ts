import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEnvironmentOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentOutputs: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        environmentName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The environment name.' }),
        ),
      }),
    )
    .output(ListEnvironmentOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
