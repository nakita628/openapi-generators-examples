import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageDescriptionSchema } from '../components'

const t = initTRPC.create()

export const describeRouter = t.router({
  postDescribe: t.procedure
    .input(
      v.object({
        maxCandidates: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
        descriptionExclude: v.optional(v.array(v.picklist(['Celebrities', 'Landmarks']))),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(ImageDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
