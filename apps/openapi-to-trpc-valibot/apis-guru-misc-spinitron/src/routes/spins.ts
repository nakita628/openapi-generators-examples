import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BaseIndexResponseSchema, SpinSchema } from '../components'

const t = initTRPC.create()

export const spinsRouter = t.router({
  getSpins: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        playlist_id: v.optional(v.pipe(v.number(), v.integer())),
        show_id: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        fields: v.optional(v.array(v.string())),
        expand: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.intersect([BaseIndexResponseSchema, v.partial(v.object({ items: v.array(SpinSchema) }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpins: t.procedure.output(SpinSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpinsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        fields: v.optional(v.array(v.string())),
        expand: v.optional(v.array(v.string())),
      }),
    )
    .output(SpinSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
