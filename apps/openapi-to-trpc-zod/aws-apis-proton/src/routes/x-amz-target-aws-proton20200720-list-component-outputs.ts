import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListComponentOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponentOutputs: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        componentName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the component whose outputs you want.' }),
        ),
      }),
    )
    .output(ListComponentOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
