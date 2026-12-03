import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteResourcePolicyResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      z.object({
        PolicyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the resource policy to delete.' }),
        PolicyRevisionId: z
          .string()
          .meta({
            description:
              'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteResourcePolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
