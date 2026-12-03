import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteWorldTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteWorldTemplateRouter = t.router({
  postDeleteWorldTemplate: t.procedure
    .input(
      v.object({
        template: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world template you want to delete.'),
        ),
      }),
    )
    .output(DeleteWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
