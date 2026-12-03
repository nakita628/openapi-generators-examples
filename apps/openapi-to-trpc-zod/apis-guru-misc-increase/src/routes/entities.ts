import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
    )
    .output(EntityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntities: t.procedure
    .input(CreateAnEntityParametersSchema)
    .output(EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesEntityId: t.procedure
    .input(
      z.object({
        entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
      }),
    )
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesEntityIdSupplementalDocuments: t.procedure
    .input(
      z.object({
        entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
        file_id: z
          .string()
          .meta({ description: 'The identifier of the File containing the document.' }),
      }),
    )
    .output(EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
