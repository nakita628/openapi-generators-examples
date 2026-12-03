import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OCSMetaSchema,
  RecipientSchema,
  ShareSchema,
  StateSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsSharingApiV1Recipients: t.procedure
    .input(
      v.object({
        'filterRecipientTypeClasses[]': v.optional(
          v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        ),
        query: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          10n,
        ),
        offset: v.optional(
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
          0n,
        ),
        id: v.optional(v.nullable(v.string()), null),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RecipientSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSharingApiV1Secret: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1Share: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdState: t.procedure
    .input(
      v.object({
        id: v.string(),
        state: v.pipe(StateSchema, v.description('New state of the share')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdUserStatus: t.procedure
    .input(
      v.object({
        id: v.string(),
        userStatus: v.pipe(UserStatusSchema, v.description('New user status for the share')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareIdSource: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the source'),
        ),
        value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the source')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareIdSource: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareIdRecipient: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        instance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareIdRecipient: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
        instance: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecret: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        instance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
        secret: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Secret of the recipient'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdProperty: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the property'),
        ),
        value: v.optional(v.pipe(v.nullable(v.string()), v.description('Value of the property'))),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdPermission: t.procedure
    .input(
      v.object({
        id: v.string(),
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the permission'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermission: t.procedure
    .input(
      v.object({
        id: v.string(),
        recipientClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        recipientValue: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        recipientInstance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
        permissionClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the permission'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdPermissionPreset: t.procedure
    .input(
      v.object({
        id: v.string(),
        permissionPresetClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('New permission preset of the share'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareId: t.procedure
    .input(
      v.object({
        id: v.string(),
        secret: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Secret of the share'),
        ),
        arguments: v.pipe(
          v.optional(v.record(v.string(), v.object({})), {}),
          v.description('Arguments for accessing the share'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSharingApiV1Shares: t.procedure
    .input(
      v.object({
        filterSourceTypeClass: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        filterSourceTypeValue: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        filterState: v.optional(v.nullable(StateSchema)),
        filterUserStatus: v.optional(v.nullable(UserStatusSchema)),
        lastShareID: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          100n,
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
