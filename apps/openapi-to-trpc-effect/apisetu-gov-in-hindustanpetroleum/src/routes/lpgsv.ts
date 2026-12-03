import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const lpgsvRouter = t.router({
  postLpgsvCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              DOB: Schema.String.annotate({
                description: 'Date of birth in DD-MM-YYYY format',
                jsonSchemaExamples: ['31-12-1980'],
              }),
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              GENDER: Schema.String.annotate({
                description: 'Gender - M for male, F for female and O for other',
                jsonSchemaExamples: ['M'],
              }),
              LPGId: Schema.String.annotate({
                description: 'LPG ID',
                jsonSchemaExamples: ['21100668300009481'],
              }),
              SVNo: Schema.String.annotate({
                description: 'SV No',
                jsonSchemaExamples: ['1010935'],
              }),
              UID: Schema.String.annotate({
                description: 'Aadhaar number',
                jsonSchemaExamples: ['123412341234'],
              }),
            }),
          ),
          consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
          format: Schema.Literal('pdf').annotate({
            description: 'The format of the certificate in response.',
          }),
          txnId: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
