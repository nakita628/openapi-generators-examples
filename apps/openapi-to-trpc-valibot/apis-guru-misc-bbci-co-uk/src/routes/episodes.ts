import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  getEpisodesPid: t.procedure
    .input(
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesPidNext: t.procedure
    .input(
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesPidPostrolls: t.procedure
    .input(
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesPidPrerolls: t.procedure
    .input(
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesPidRecommendations: t.procedure
    .input(
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
