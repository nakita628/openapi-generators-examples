import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataAttributeOptionsSchema, DataAttributeSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const dataAttributesUpdateRouter = t.router({
  postDataAttributesUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
        name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
        description: z
          .string()
          .meta({ description: 'Description of the data attribute.' })
          .exactOptional(),
        options: DataAttributeOptionsSchema.exactOptional(),
        pinned: z
          .boolean()
          .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DataAttributeSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
