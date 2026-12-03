import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const camRouter = t.router({
  getCamActivity: t.procedure
    .input(v.partial(v.object({ title: v.string(), contributor: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamInstanceId: t.procedure
    .input(
      v.object({
        id: v.string(),
        title: v.optional(v.string()),
        contributor: v.optional(v.string()),
      }),
    )
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamInstances: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamModel: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamModelContributors: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamModelProperties: t.procedure
    .input(v.partial(v.object({ title: v.string(), contributor: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelPropertyValues: t.procedure
    .input(v.partial(v.object({ title: v.string(), contributor: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelQuery: t.procedure
    .input(v.partial(v.object({ title: v.string(), contributor: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamPhysicalInteraction: t.procedure
    .input(v.partial(v.object({ title: v.string(), contributor: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
