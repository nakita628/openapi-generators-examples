import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnvironmentTemplateFilterListSchema, ListEnvironmentsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironments: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          environmentTemplates: v.intersect([
            EnvironmentTemplateFilterListSchema,
            v.pipe(v.any(), v.description('An array of the versions of the environment template.')),
          ]),
        }),
      ),
    )
    .output(ListEnvironmentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
