import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

const t = initTRPC.create()

export const edgeGroupsRouter = t.router({
  getEdgeGroups: t.procedure.output(z.array(EdgegroupsDecoratedEdgeGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEdgeGroups: t.procedure
    .input(EdgegroupsEdgeGroupCreatePayloadSchema)
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerEdgeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        Dynamic: z.boolean().exactOptional(),
        Endpoints: z.array(z.int()).exactOptional(),
        Name: z.string().exactOptional(),
        PartialMatch: z.boolean().exactOptional(),
        TagIDs: z.array(z.int()).exactOptional(),
      }),
    )
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
