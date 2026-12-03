import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkSchema,
  MicrosoftGraphWorkforceIntegrationCollectionResponseSchema,
  MicrosoftGraphWorkforceIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const teamworkRouter = t.router({
  getTeamwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'workforceIntegrations'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'workforceIntegrations'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamwork: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkMicrosoftGraphSendActivityNotificationToRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          chainId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          previewText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphItemBodySchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphTeamworkNotificationRecipientSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
          teamsAppId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          templateParameters: Schema.optionalKey(
            Schema.Array(
              Schema.Union([MicrosoftGraphKeyValuePairSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          ),
          topic: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkActivityTopicSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrations: t.procedure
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
                'createdDateTime',
                'createdDateTime desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'apiVersion',
                'apiVersion desc',
                'displayName',
                'displayName desc',
                'encryption',
                'encryption desc',
                'isActive',
                'isActive desc',
                'supportedEntities',
                'supportedEntities desc',
                'url',
                'url desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'apiVersion',
                'displayName',
                'encryption',
                'isActive',
                'supportedEntities',
                'url',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkforceIntegrationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkWorkforceIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphWorkforceIntegrationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkforceIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsCount: t.procedure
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
  getTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'workforceIntegration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'apiVersion',
                'displayName',
                'encryption',
                'isActive',
                'supportedEntities',
                'url',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkforceIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'workforceIntegration-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'workforceIntegration-id': Schema.String,
          body: MicrosoftGraphWorkforceIntegrationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWorkforceIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
