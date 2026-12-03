import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesDuplicateRouter = t.router({
  postTemplatesDuplicate: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
          }),
        title: z
          .string()
          .meta({ description: 'Override the title of the duplicated template.' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          })
          .exactOptional(),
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
