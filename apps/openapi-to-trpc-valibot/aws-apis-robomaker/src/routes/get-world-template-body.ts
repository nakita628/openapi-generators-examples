import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetWorldTemplateBodyResponseSchema } from '../components'

const t = initTRPC.create()

export const getWorldTemplateBodyRouter = t.router({
  postGetWorldTemplateBody: t.procedure
    .input(
      v.partial(
        v.object({
          template: v.pipe(
            v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
            v.description('The Amazon Resource Name (arn) of the world template.'),
          ),
          generationJob: v.pipe(
            v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
            v.description('The Amazon Resource Name (arn) of the world generator job.'),
          ),
        }),
      ),
    )
    .output(GetWorldTemplateBodyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
