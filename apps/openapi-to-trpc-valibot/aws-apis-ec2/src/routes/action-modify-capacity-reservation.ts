import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyCapacityReservationRouter = t.router({
  getActionModifyCapacityReservation: t.procedure
    .input(
      v.object({
        CapacityReservationId: v.string(),
        InstanceCount: v.optional(v.pipe(v.number(), v.integer())),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EndDateType: v.optional(v.picklist(['unlimited', 'limited'])),
        Accept: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        AdditionalInfo: v.optional(v.string()),
        Action: v.literal('ModifyCapacityReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCapacityReservation: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyCapacityReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
