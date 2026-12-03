import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntitiesSchema, EntityDataSchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure.output(v.array(EntitiesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEntities: t.procedure.output(v.array(EntityDataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
