import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationMethodConfigurationsRouter = t.router({
  getAuthenticationMethodConfigurations: t.procedure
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
            Schema.Array(Schema.Literals(['id', 'id desc', 'state', 'state desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'state'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationMethodConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodConfigurationsCount: t.procedure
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
  getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'authenticationMethodConfiguration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'state'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'authenticationMethodConfiguration-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'authenticationMethodConfiguration-id': Schema.String,
          body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationMethodConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
