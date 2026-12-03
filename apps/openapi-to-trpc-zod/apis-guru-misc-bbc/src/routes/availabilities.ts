import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const availabilitiesRouter = t.router({
  getAvailabilities: t.procedure
    .input(
      z.object({
        sort: z.literal('scheduled_start').exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        availability: z.array(z.literal('available')).exactOptional(),
        descendants_of: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
        media_set: z.array(z.string()).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        page_size: z.int().max(300).default(10).exactOptional(),
        territory: z.array(z.enum(['uk', 'nonuk', 'world'])).exactOptional(),
        debug: z.boolean().exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
