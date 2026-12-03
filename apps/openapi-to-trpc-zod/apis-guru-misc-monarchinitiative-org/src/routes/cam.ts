import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const camRouter = t.router({
  getCamActivity: t.procedure
    .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamInstanceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().exactOptional(),
        contributor: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema))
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
    .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelPropertyValues: t.procedure
    .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelQuery: t.procedure
    .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamPhysicalInteraction: t.procedure
    .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
