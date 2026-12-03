import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseIndexResponseSchema, SpinSchema } from '../components'

const t = initTRPC.create()

export const spinsRouter = t.router({
  getSpins: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        playlist_id: z.int().exactOptional(),
        show_id: z.int().exactOptional(),
        count: z.int().min(1).default(20).exactOptional(),
        page: z.int().min(1).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseIndexResponseSchema,
        z.object({ items: z.array(SpinSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpins: t.procedure.output(SpinSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpinsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SpinSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
