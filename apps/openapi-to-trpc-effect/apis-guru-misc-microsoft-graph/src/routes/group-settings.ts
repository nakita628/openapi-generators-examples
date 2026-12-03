import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphGroupSettingCollectionResponseSchema,
  MicrosoftGraphGroupSettingSchema,
} from '../components'

const t = initTRPC.create()

export const groupSettingsRouter = t.router({
  getGroupSettings: t.procedure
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
                'displayName',
                'displayName desc',
                'templateId',
                'templateId desc',
                'values',
                'values desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'templateId', 'values'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSettingCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupSettings: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphGroupSettingSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupSettingsCount: t.procedure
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
  getGroupSettingsGroupSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'groupSetting-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'templateId', 'values'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupSettingsGroupSettingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'groupSetting-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupSettingsGroupSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'groupSetting-id': Schema.String, body: MicrosoftGraphGroupSettingSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
