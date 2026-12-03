import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EntitiesSchema, EntityDataSchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EntitiesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntities: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EntityDataSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
