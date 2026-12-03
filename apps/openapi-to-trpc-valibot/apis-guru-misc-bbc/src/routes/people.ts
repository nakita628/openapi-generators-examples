import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      v.object({
        authority: v.optional(v.string()),
        has_external_id: v.optional(v.array(v.picklist(['true', 'false']))),
        id: v.optional(v.array(v.string())),
        id_type: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 10),
        partner_id: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        partner_pid: v.optional(
          v.array(
            v.optional(
              v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
              's0000001',
            ),
          ),
        ),
        pid: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        programme: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
