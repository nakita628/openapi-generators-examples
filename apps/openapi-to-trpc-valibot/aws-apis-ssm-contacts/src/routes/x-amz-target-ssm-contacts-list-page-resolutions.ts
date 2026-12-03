import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPageResolutionsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPageResolutionsRouter = t.router({
  postXAmzTargetSSMContactsListPageResolutions: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
            ),
          ),
        ]),
      }),
    )
    .output(ListPageResolutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
