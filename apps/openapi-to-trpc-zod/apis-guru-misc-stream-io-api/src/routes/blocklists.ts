import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateBlockListRequestSchema,
  GetBlockListResponseSchema,
  ListBlockListResponseSchema,
  ResponseSchema,
  UpdateBlockListRequestSchema,
} from '../components'

const t = initTRPC.create()

export const blocklistsRouter = t.router({
  getBlocklists: t.procedure.output(ListBlockListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBlocklists: t.procedure
    .input(CreateBlockListRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocklistsName: t.procedure.output(GetBlockListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBlocklistsName: t.procedure
    .input(UpdateBlockListRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistsName: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
