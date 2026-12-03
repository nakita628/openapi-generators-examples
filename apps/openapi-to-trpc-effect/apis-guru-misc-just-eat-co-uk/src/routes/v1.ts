import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LegacyTempOfflineStatusSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1TenantRestaurantsEventOffline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          allowRestaurantOverride: Schema.Boolean.annotate({
            description:
              'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
          }),
          category: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A free text category used to group multiple events. This field is not intended to be used by clients.',
              jsonSchemaDeprecated: true,
            }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description: 'ISO 8601 format of the end datetime of the offline event.',
            }),
          ),
          legacyTempOfflineType: Schema.optionalKey(LegacyTempOfflineStatusSchema),
          name: Schema.String.annotate({ description: 'Name of the offline event to be created.' }),
          reason: Schema.String.annotate({
            description: 'The reason for creating the offline event.',
          }),
          restaurantIds: Schema.String.annotate({
            description:
              'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
          }),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'ISO 8601 format of the start datetime of the offline event.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restaurantEventId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the offline event created' }),
          ),
          restaurantIds: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A CSV of the restaurant IDs added to the offline event',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { restaurantEventId: '03bff206-d136-405f-b789-95190e9711a4', restaurantIds: '12345' },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TenantRestaurantsIdEventOffline: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
