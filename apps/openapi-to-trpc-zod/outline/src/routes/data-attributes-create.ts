import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  DataAttributeSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesCreateRouter = t.router({
  postDataAttributesCreate: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
        description: z
          .string()
          .meta({
            description: 'Description of the data attribute.',
            examples: ['The current status of the document.'],
          })
          .exactOptional(),
        dataType: DataAttributeDataTypeSchema,
        options: DataAttributeOptionsSchema.exactOptional(),
        pinned: z
          .boolean()
          .default(false)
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
