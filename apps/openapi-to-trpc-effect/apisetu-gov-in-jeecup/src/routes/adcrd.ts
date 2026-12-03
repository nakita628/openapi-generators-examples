import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const adcrdRouter = t.router({
  postAdcrdCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              ApplicationNo: Schema.String.annotate({
                description: 'ApplicationNo',
                jsonSchemaExamples: ['2000001'],
              }),
              DOB: Schema.String.annotate({
                description: 'Date of birth in DD-MM-YYYY format',
                jsonSchemaExamples: ['31-12-1980'],
              }),
              ExamYear: Schema.String.annotate({
                description: 'Year of Examination',
                jsonSchemaExamples: ['2018'],
              }),
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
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
