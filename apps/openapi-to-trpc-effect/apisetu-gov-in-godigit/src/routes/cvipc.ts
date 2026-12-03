import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cvipcRouter = t.router({
  postCvipcCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              DOB: Schema.String.annotate({
                description: 'Date of birth in DD-MM-YYYY format',
                jsonSchemaExamples: ['31-12-1980'],
              }),
              DocumentNumber: Schema.String.annotate({
                description: 'Enter Value',
                jsonSchemaExamples: ['01234567890/12345678901234567/AA11AA1111'],
              }),
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              GENDER: Schema.String.annotate({
                description: 'Gender - M for male, F for female and O for other',
                jsonSchemaExamples: ['M'],
              }),
              PolicyNumber: Schema.String.annotate({
                description: 'PolicyNumber',
                jsonSchemaExamples: ['D0123456789'],
              }),
              SearchDocument: Schema.String.annotate({
                description: 'Select Any one form the list',
                jsonSchemaExamples: ['Mobile Number,Chassis Number,Vehicle Registration Number'],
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
