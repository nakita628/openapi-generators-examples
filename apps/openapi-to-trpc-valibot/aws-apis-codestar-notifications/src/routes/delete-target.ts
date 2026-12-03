import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteTargetResultSchema } from '../components'

const t = initTRPC.create()

export const deleteTargetRouter = t.router({
  postDeleteTarget: t.procedure
    .input(
      v.object({
        TargetAddress: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
          v.description(
            'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
          ),
        ),
        ForceUnsubscribeAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
            ),
          ),
        ),
      }),
    )
    .output(DeleteTargetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
