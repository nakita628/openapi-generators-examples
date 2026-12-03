import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      v.object({
        sort: v.optional(v.literal('pid')),
        sort_direction: v.optional(v.literal('descending')),
        mixin: v.optional(
          v.array(v.picklist(['alternate_images', 'group_for', 'images', 'related_links'])),
        ),
        for_descendants_of: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
        for_programme: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
        group: v.optional(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
        group_type: v.optional(
          v.array(v.picklist(['collection', 'franchise', 'gallery', 'season'])),
        ),
        member: v.optional(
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
