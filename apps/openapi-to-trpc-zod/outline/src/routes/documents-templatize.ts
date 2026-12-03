import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const documentsTemplatizeRouter = t.router({
  postDocumentsTemplatize: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Identifier for the collection where the template should be created',
          })
          .exactOptional(),
        publish: z.boolean().meta({ description: 'Whether the new template should be published' }),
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
