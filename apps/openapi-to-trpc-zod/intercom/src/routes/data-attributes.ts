import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeListSchema,
  DataAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesRouter = t.router({
  getDataAttributes: t.procedure
    .input(
      z.object({
        model: z.enum(['contact', 'company']).exactOptional(),
        include_archived: z.boolean().exactOptional(),
      }),
    )
    .output(DataAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataAttributes: t.procedure
    .input(CreateDataAttributeRequestSchema)
    .output(DataAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataAttributesDataAttributeId: t.procedure
    .input(
      z.object({
        data_attribute_id: z.int(),
        archived: z
          .boolean()
          .meta({
            description: 'Whether the attribute is to be archived or not.',
            examples: [false],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The readable description you see in the UI for the attribute.',
            examples: ['My Data Attribute Description'],
          })
          .exactOptional(),
        messenger_writable: z
          .boolean()
          .meta({
            description: 'Can this attribute be updated by the Messenger',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(DataAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
