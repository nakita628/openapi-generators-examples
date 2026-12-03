import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageFormatSchema } from '../components'

const t = initTRPC.create()

export const UserImageRouter = t.router({
  getUserImage: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImage: t.procedure.input(z.object({ userId: z.uuid().exactOptional() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserImage: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUserImage: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
