import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRestoreRouter = t.router({
  postTemplatesRestore: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          }),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
