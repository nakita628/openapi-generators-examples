import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItems: t.procedure
    .input(
      z.object({
        sort: z.literal('pid').exactOptional(),
        sort_direction: z.literal('descending').exactOptional(),
        mixin: z.array(z.enum(['contributions', 'images', 'offset', 'play_event'])).exactOptional(),
        authority: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        id_type: z.string().exactOptional(),
        item_type: z
          .array(z.enum(['chapter', 'highlight', 'music', 'speech', 'other']))
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        page_size: z.int().max(300).default(10).exactOptional(),
        partner_id: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
        partner_pid: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8)
              .default('s0000001'),
          )
          .exactOptional(),
        people: z.string().exactOptional(),
        pid: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
        programme: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        q: z.string().exactOptional(),
        segment_event: z.string().exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
