import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const versionsRouter = t.router({
  getVersions: t.procedure
    .input(
      v.object({
        availability: v.optional(v.array(v.literal('available'))),
        descendants_of: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        media_set: v.optional(v.array(v.string())),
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
        payment_type: v.optional(v.array(v.picklist(['free', 'bbcstore', 'uscansvod']))),
        pid: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
