import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetTemplateRouter = t.router({
  getActionGetTemplate: t.procedure
    .input(
      v.object({
        StackName: v.optional(v.string()),
        ChangeSetName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
        ),
        TemplateStage: v.optional(v.picklist(['Original', 'Processed'])),
        Action: v.literal('GetTemplate'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTemplate: t.procedure
    .input(v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
