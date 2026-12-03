import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteTargetResultSchema } from '../components'

const t = initTRPC.create()

export const deleteTargetRouter = t.router({
  postDeleteTarget: t.procedure
    .input(
      z.object({
        TargetAddress: z
          .string()
          .min(1)
          .max(320)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
          }),
        ForceUnsubscribeAll: z
          .boolean()
          .meta({
            description:
              'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteTargetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
