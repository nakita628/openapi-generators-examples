import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContactStatusSchema, ListContactsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  postContacts: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        endTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End time of a contact in UTC.'),
        ),
        groundStation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[ a-zA-Z0-9-._:=]{4,256}$/),
              v.minCodePoints(4),
              v.maxCodePoints(500),
            ),
            v.description('Name of a ground station.'),
          ),
        ),
        missionProfileArn: v.optional(
          v.pipe(v.string(), v.description('ARN of a mission profile.')),
        ),
        satelliteArn: v.optional(v.pipe(v.string(), v.description('ARN of a satellite.'))),
        startTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start time of a contact in UTC.'),
        ),
        statusList: v.pipe(
          v.pipe(v.array(ContactStatusSchema), v.minLength(0), v.maxLength(500)),
          v.description('Status of a contact reservation.'),
        ),
      }),
    )
    .output(ListContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
