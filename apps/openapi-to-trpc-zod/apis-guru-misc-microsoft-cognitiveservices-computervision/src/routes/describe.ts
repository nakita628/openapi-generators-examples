import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageDescriptionSchema } from '../components'

const t = initTRPC.create()

export const describeRouter = t.router({
  postDescribe: t.procedure
    .input(
      z.object({
        maxCandidates: z.int32().default(1).exactOptional(),
        language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
        descriptionExclude: z.array(z.enum(['Celebrities', 'Landmarks'])).exactOptional(),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .output(ImageDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
