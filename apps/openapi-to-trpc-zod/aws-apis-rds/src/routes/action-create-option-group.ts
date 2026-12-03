import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOptionGroupRouter = t.router({
  getActionCreateOptionGroup: t.procedure
    .input(
      z.object({
        OptionGroupName: z.string(),
        EngineName: z.string(),
        MajorEngineVersion: z.string(),
        OptionGroupDescription: z.string(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOptionGroup: t.procedure
    .input(z.object({ Action: z.literal('CreateOptionGroup'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
