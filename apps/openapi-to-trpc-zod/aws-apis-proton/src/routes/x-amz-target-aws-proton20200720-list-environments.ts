import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnvironmentTemplateFilterListSchema, ListEnvironmentsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironments: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        environmentTemplates: z
          .intersection(
            EnvironmentTemplateFilterListSchema,
            z.any().meta({ description: 'An array of the versions of the environment template.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEnvironmentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
