import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

const t = initTRPC.create()

export const psd2RegistrationsRouter = t.router({
  getPsd2Registrations: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        psd2registrations: v.array(Psd2RegistrationSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2Registration: t.procedure
    .input(
      v.object({
        'id_psd2-registration': v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(Psd2RegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2registrationLogs: t.procedure
    .input(
      v.object({
        id_psd2registration: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        psd2registrationlogs: v.array(Psd2RegistrationLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
