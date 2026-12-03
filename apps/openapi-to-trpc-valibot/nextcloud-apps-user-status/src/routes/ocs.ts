import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsUserStatusApiV1Heartbeat: t.procedure
    .input(v.object({ status: v.pipe(v.string(), v.description('Only online, away')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1PredefinedStatuses: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PredefinedSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1Statuses: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.nullable(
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
          ),
          null,
        ),
        offset: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          null,
        ),
        lastId: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          null,
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PublicSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1StatusesUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PublicSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1UserStatus: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusStatus: t.procedure
    .input(v.object({ statusType: v.pipe(v.string(), v.description('The new status type')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefined: t.procedure
    .input(
      v.object({
        messageId: v.pipe(v.string(), v.description('ID of the predefined message')),
        clearAt: v.optional(
          v.pipe(
            v.nullable(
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
            ),
            v.description('When the message should be cleared'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustom: t.procedure
    .input(
      v.partial(
        v.object({
          statusIcon: v.pipe(v.nullable(v.string()), v.description('Icon of the status')),
          message: v.pipe(v.nullable(v.string()), v.description('Message of the status')),
          clearAt: v.pipe(
            v.nullable(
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
            ),
            v.description('When the message should be cleared'),
          ),
        }),
      ),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId: t.procedure
    .input(v.object({ messageId: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.union([PrivateSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
