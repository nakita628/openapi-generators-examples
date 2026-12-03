import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const certificateBasedAuthConfigurationRouter = t.router({
  getCertificateBasedAuthConfiguration: t.procedure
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
                'certificateAuthorities',
                'certificateAuthorities desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'certificateAuthorities'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateBasedAuthConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphCertificateBasedAuthConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCertificateBasedAuthConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificateBasedAuthConfigurationCount: t.procedure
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
  getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'certificateBasedAuthConfiguration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'certificateAuthorities'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCertificateBasedAuthConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'certificateBasedAuthConfiguration-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'certificateBasedAuthConfiguration-id': Schema.String,
          body: MicrosoftGraphCertificateBasedAuthConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCertificateBasedAuthConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
