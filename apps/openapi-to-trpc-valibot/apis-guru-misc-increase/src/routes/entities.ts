import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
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
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      }),
    )
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesEntityIdSupplementalDocuments: t.procedure
    .input(
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
        file_id: v.pipe(
          v.string(),
          v.description('The identifier of the File containing the document.'),
        ),
      }),
    )
    .output(EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
