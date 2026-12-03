import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

const t = initTRPC.create()

export const edgeGroupsRouter = t.router({
  getEdgeGroups: t.procedure.output(v.array(EdgegroupsDecoratedEdgeGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEdgeGroups: t.procedure
    .input(EdgegroupsEdgeGroupCreatePayloadSchema)
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerEdgeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        Dynamic: v.optional(v.boolean()),
        Endpoints: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        Name: v.optional(v.string()),
        PartialMatch: v.optional(v.boolean()),
        TagIDs: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
