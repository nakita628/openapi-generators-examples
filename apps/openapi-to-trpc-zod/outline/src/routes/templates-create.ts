import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesCreateRouter = t.router({
  postTemplatesCreate: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .meta({ description: 'Optionally provide a specific UUID for the template.' })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title of the template. Required when publishing.' })
          .exactOptional(),
        data: z
          .object({})
          .meta({
            description:
              'The body of the template as a Prosemirror document. Required when publishing.',
          })
          .exactOptional(),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'An emoji to use as the template icon.' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({ description: 'The color of the template icon in hex format.' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Identifier for the collection to which the template belongs.' })
          .exactOptional(),
        publish: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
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
