import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRotationsResultSchema, RotationNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationsRouter = t.router({
  postXAmzTargetSSMContactsListRotations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          RotationNamePrefix: v.intersect([
            RotationNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListRotationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
