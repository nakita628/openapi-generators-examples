import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItems: t.procedure
    .input(
      v.object({
        sort: v.optional(v.literal('pid')),
        sort_direction: v.optional(v.literal('descending')),
        mixin: v.optional(v.array(v.picklist(['contributions', 'images', 'offset', 'play_event']))),
        authority: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        id_type: v.optional(v.string()),
        item_type: v.optional(
          v.array(v.picklist(['chapter', 'highlight', 'music', 'speech', 'other'])),
        ),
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
        people: v.optional(v.string()),
        pid: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        programme: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
        q: v.optional(v.string()),
        segment_event: v.optional(v.string()),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
