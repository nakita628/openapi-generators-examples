import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const micerRouter = t.router({
  postMicerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              APPNO: Schema.String.annotate({
                description: 'Application No',
                jsonSchemaExamples: ['MMIG1907220002'],
              }),
              Date_Of_Birth: Schema.String.annotate({
                description: 'Date Of Birth',
                jsonSchemaExamples: ['11-11-1990'],
              }),
              ENROLNO: Schema.String.annotate({
                description: 'Enrollment No',
                jsonSchemaExamples: ['MG005M010916003'],
              }),
              ROLLNO: Schema.String.annotate({
                description: 'Roll No',
                jsonSchemaExamples: ['1938805'],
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
