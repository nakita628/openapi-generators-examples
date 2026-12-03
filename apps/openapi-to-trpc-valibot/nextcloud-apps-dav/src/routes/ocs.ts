import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsDavApiV1Direct: t.procedure
    .input(
      v.object({
        fileId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the file'),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Duration until the link expires'),
          ),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1FederatedCalendarsPending: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(PendingFederatedCalendarSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId: t.procedure
    .input(
      v.object({
        id: v.pipe(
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
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId: t.procedure
    .input(
      v.object({
        id: v.pipe(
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
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1EventsUpcoming: t.procedure
    .input(v.object({ location: v.optional(v.nullable(v.string()), null) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ events: v.array(UpcomingEventSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNow: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        firstDay: v.pipe(
          v.string(),
          v.description('First day of the absence in format `YYYY-MM-DD`'),
        ),
        lastDay: v.pipe(
          v.string(),
          v.description('Last day of the absence in format `YYYY-MM-DD`'),
        ),
        status: v.pipe(
          v.string(),
          v.description('Short text that is set as user status during the absence'),
        ),
        message: v.pipe(
          v.string(),
          v.description('Longer multiline message that is shown to others during the absence'),
        ),
        replacementUserId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('User id of the replacement user')),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCalendarExport: t.procedure
    .input(
      v.object({
        target: v.pipe(v.string(), v.description('calendar id')),
        type: v.pipe(v.optional(v.nullable(v.string()), null), v.description('data format')),
        options: v.optional(
          v.pipe(
            v.object({
              rangeStart: v.string(),
              rangeCount: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
            }),
            v.description('configuration options'),
          ),
        ),
        user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
      }),
    )
    .output(v.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCalendarImport: t.procedure
    .input(
      v.object({
        transaction: v.pipe(v.string(), v.description('client generated transaction id')),
        target: v.pipe(v.string(), v.description('calendar id')),
        options: v.pipe(
          v.partial(
            v.object({
              format: v.string(),
              validation: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
              ),
              errors: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n)]),
              ),
              supersede: v.boolean(),
              showCreated: v.boolean(),
              showUpdated: v.boolean(),
              showSkipped: v.boolean(),
              showErrors: v.boolean(),
            }),
          ),
          v.description('configuration options'),
        ),
        data: v.pipe(v.string(), v.description('calendar data')),
        user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpContactsImport: t.procedure
    .input(
      v.object({
        transaction: v.pipe(v.string(), v.description('client generated transaction id')),
        target: v.pipe(v.string(), v.description('address book id')),
        options: v.pipe(
          v.partial(
            v.object({
              format: v.string(),
              validation: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
              ),
              errors: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n)]),
              ),
              supersede: v.boolean(),
            }),
          ),
          v.description('configuration options'),
        ),
        data: v.pipe(v.string(), v.description('contacts data')),
        user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
