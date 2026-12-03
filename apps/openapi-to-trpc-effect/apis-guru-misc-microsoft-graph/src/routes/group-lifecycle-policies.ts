import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema,
  MicrosoftGraphGroupLifecyclePolicySchema,
} from '../components'

const t = initTRPC.create()

export const groupLifecyclePoliciesRouter = t.router({
  getGroupLifecyclePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'alternateNotificationEmails',
                'alternateNotificationEmails desc',
                'groupLifetimeInDays',
                'groupLifetimeInDays desc',
                'managedGroupTypes',
                'managedGroupTypes desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'alternateNotificationEmails',
                'groupLifetimeInDays',
                'managedGroupTypes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphGroupLifecyclePolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupLifecyclePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'groupLifecyclePolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'alternateNotificationEmails',
                'groupLifetimeInDays',
                'managedGroupTypes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupLifecyclePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'groupLifecyclePolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'groupLifecyclePolicy-id': Schema.String,
          body: MicrosoftGraphGroupLifecyclePolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupLifecyclePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'groupLifecyclePolicy-id': Schema.String,
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'groupLifecyclePolicy-id': Schema.String,
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
