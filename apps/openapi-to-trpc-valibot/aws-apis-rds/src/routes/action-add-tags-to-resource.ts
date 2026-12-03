import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsToResourceRouter = t.router({
  getActionAddTagsToResource: t.procedure
    .input(
      v.object({
        ResourceName: v.string(),
        Tags: v.pipe(
          v.array(v.intersect([TagSchema, v.any()])),
          v.description(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        ),
        Action: v.literal('AddTagsToResource'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTagsToResource: t.procedure
    .input(v.object({ Action: v.literal('AddTagsToResource'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
