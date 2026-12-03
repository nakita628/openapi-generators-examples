import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOptionGroupRouter = t.router({
  getActionCreateOptionGroup: t.procedure
    .input(
      v.object({
        OptionGroupName: v.string(),
        EngineName: v.string(),
        MajorEngineVersion: v.string(),
        OptionGroupDescription: v.string(),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateOptionGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOptionGroup: t.procedure
    .input(v.object({ Action: v.literal('CreateOptionGroup'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
