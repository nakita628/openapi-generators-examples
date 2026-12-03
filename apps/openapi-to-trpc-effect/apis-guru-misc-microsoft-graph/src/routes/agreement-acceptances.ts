import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
} from '../components'

const t = initTRPC.create()

export const agreementAcceptancesRouter = t.router({
  getAgreementAcceptances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'agreementFileId',
                'agreementId',
                'deviceDisplayName',
                'deviceId',
                'deviceOSType',
                'deviceOSVersion',
                'expirationDateTime',
                'recordedDateTime',
                'state',
                'userDisplayName',
                'userEmail',
                'userId',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementAcceptances: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreementAcceptance-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'agreementFileId',
                'agreementId',
                'deviceDisplayName',
                'deviceId',
                'deviceOSType',
                'deviceOSVersion',
                'expirationDateTime',
                'recordedDateTime',
                'state',
                'userDisplayName',
                'userEmail',
                'userId',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'agreementAcceptance-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreementAcceptance-id': Schema.String,
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
