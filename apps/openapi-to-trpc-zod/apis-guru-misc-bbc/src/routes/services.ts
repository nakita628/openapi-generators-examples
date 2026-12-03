import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      z.object({
        end_from: z.iso.datetime({ offset: true }).exactOptional(),
        end_to: z.iso.datetime({ offset: true }).exactOptional(),
        mid: z.array(z.string()).exactOptional(),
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
        q: z.string().exactOptional(),
        service_type: z
          .array(
            z.enum([
              'Interactive',
              'Local Radio',
              'Master Brand Only',
              'National Radio',
              'On Demand',
              'Regional Radio',
              'Simulcast',
              'TV',
              'Web Only',
              'Webcast',
            ]),
          )
          .exactOptional(),
        sid: z.array(z.string()).exactOptional(),
        start_from: z.iso.datetime({ offset: true }).exactOptional(),
        start_to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
