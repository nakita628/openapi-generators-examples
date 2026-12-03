import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphApplicationServicePrincipalSchema,
  MicrosoftGraphApplicationTemplateCollectionResponseSchema,
  MicrosoftGraphApplicationTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const applicationTemplatesRouter = t.router({
  getApplicationTemplates: t.procedure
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
                'categories',
                'categories desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'homePageUrl',
                'homePageUrl desc',
                'logoUrl',
                'logoUrl desc',
                'publisher',
                'publisher desc',
                'supportedProvisioningTypes',
                'supportedProvisioningTypes desc',
                'supportedSingleSignOnModes',
                'supportedSingleSignOnModes desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'categories',
                'description',
                'displayName',
                'homePageUrl',
                'logoUrl',
                'publisher',
                'supportedProvisioningTypes',
                'supportedSingleSignOnModes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationTemplateCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesCount: t.procedure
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
  getApplicationTemplatesApplicationTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'applicationTemplate-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'categories',
                'description',
                'displayName',
                'homePageUrl',
                'logoUrl',
                'publisher',
                'supportedProvisioningTypes',
                'supportedSingleSignOnModes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'applicationTemplate-id': Schema.String,
          displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphApplicationServicePrincipalSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
