import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const availabilitiesRouter = t.router({
  getAvailabilities: t.procedure
    .input(
      v.object({
        sort: v.optional(v.literal('scheduled_start')),
        sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
        availability: v.optional(v.array(v.literal('available'))),
        descendants_of: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        media_set: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 10),
        territory: v.optional(v.array(v.picklist(['uk', 'nonuk', 'world']))),
        debug: v.optional(v.boolean()),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
