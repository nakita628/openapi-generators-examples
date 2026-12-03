import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateChannelTypeRequestSchema,
  CreateChannelTypeResponseSchema,
  ListChannelTypesResponseSchema,
  ResponseSchema,
  UpdateChannelTypeRequestSchema,
  UpdateChannelTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channeltypesRouter = t.router({
  getChanneltypes: t.procedure.output(ListChannelTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChanneltypes: t.procedure
    .input(CreateChannelTypeRequestSchema)
    .output(CreateChannelTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChanneltypesName: t.procedure.output(ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putChanneltypesName: t.procedure
    .input(UpdateChannelTypeRequestSchema)
    .output(UpdateChannelTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChanneltypesName: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
