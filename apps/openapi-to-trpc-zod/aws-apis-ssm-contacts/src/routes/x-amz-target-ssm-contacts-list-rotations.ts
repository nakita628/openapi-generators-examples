import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRotationsResultSchema, RotationNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationsRouter = t.router({
  postXAmzTargetSSMContactsListRotations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RotationNamePrefix: z
          .intersection(
            RotationNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRotationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
