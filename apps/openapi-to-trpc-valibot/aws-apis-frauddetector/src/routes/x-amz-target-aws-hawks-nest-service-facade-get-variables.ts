import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetVariablesResultSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetVariablesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetVariables: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The name of the variable. ')),
          ]),
        }),
      ),
    )
    .output(GetVariablesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
