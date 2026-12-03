import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      z.object({
        sort: z.literal('start_date').exactOptional(),
        sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
        mixin: z.array(z.enum(['ancestor_titles', 'images', 'titles'])).exactOptional(),
        authority: z.array(z.string()).exactOptional(),
        descendants_of: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
        end_from: z.iso.datetime({ offset: true }).exactOptional(),
        end_to: z.iso.datetime({ offset: true }).exactOptional(),
        format: z.array(z.string()).exactOptional(),
        genre: z.array(z.string()).exactOptional(),
        group: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8)
          .exactOptional(),
        id: z.array(z.string()).exactOptional(),
        id_type: z.array(z.string()).exactOptional(),
        item: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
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
        q: z.string().exactOptional(),
        repeat: z.boolean().exactOptional(),
        schedule_day: z.iso.date().exactOptional(),
        schedule_day_from: z.iso.date().exactOptional(),
        schedule_day_to: z.iso.date().exactOptional(),
        service_master_brand: z.array(z.string()).exactOptional(),
        sid: z.array(z.string()).exactOptional(),
        start_from: z.iso.datetime({ offset: true }).exactOptional(),
        start_to: z.iso.datetime({ offset: true }).exactOptional(),
        version: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
