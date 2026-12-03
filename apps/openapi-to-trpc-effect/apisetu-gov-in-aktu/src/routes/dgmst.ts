import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const dgmstRouter = t.router({
  postDgmstCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              DOB: Schema.String.annotate({
                description: 'Date of birth in DD-MM-YYYY format',
                jsonSchemaExamples: ['31-12-1980'],
              }),
              EnrollmentNo: Schema.String.annotate({
                description: 'Enrollment No',
                jsonSchemaExamples: ['123456789012'],
              }),
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              RollNo: Schema.String.annotate({
                description: 'Roll No',
                jsonSchemaExamples: ['1234567890'],
              }),
              UID: Schema.String.annotate({
                description: 'Aadhaar number',
                jsonSchemaExamples: ['123412341234'],
              }),
              Year: Schema.String.annotate({
                description: 'Year',
                jsonSchemaExamples: ['1,2,3,4,5'],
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
