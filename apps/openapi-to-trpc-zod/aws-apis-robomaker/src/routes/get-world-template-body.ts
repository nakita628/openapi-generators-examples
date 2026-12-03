import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetWorldTemplateBodyResponseSchema } from '../components'

const t = initTRPC.create()

export const getWorldTemplateBodyRouter = t.router({
  postGetWorldTemplateBody: t.procedure
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (arn) of the world template.' })
          .exactOptional(),
        generationJob: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (arn) of the world generator job.' })
          .exactOptional(),
      }),
    )
    .output(GetWorldTemplateBodyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
