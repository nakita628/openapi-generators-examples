import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPageResolutionsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPageResolutionsRouter = t.router({
  postXAmzTargetSSMContactsListPageResolutions: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        PageId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
            }),
        ),
      }),
    )
    .output(ListPageResolutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
