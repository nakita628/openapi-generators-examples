import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .input(
      v.object({
        sort: v.optional(v.picklist(['group_position', 'pid'])),
        sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
        group: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
        image_type: v.optional(
          v.array(v.picklist(['standard', 'podcast', 'store', 'portrait', 'letterbox'])),
        ),
        is_alternate_image_for: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
        is_image_for: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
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
        pid: v.optional(
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
        q: v.optional(v.string()),
        embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
