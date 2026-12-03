import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteWorldTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteWorldTemplateRouter = t.router({
  postDeleteWorldTemplate: t.procedure
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
          }),
      }),
    )
    .output(DeleteWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
