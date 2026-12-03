import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      z.object({
        authority: z.string().exactOptional(),
        has_external_id: z.array(z.enum(['true', 'false'])).exactOptional(),
        id: z.array(z.string()).exactOptional(),
        id_type: z.string().exactOptional(),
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
        pid: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
        programme: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
