import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContactStatusSchema, ListContactsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  postContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          endTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'End time of a contact in UTC.' }),
          groundStation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[ a-zA-Z0-9-._:=]{4,256}$/),
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'Name of a ground station.' }),
          ),
          missionProfileArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'ARN of a mission profile.' }),
          ),
          satelliteArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'ARN of a satellite.' }),
          ),
          startTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Start time of a contact in UTC.' }),
          statusList: Schema.Array(ContactStatusSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(500))
            .annotate({ description: 'Status of a contact reservation.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContactsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
