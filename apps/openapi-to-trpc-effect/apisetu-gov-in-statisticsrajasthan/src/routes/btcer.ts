import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const btcerRouter = t.router({
  postBtcerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              Cert_Type: Schema.String.annotate({
                description: 'Type of Certificate',
                jsonSchemaExamples: ['Birth_Certificate,Still_Birth_Certificate'],
              }),
              DateofEvent: Schema.String.annotate({
                description: 'Date of Birth',
                jsonSchemaExamples: ['dd-mm-yyyy'],
              }),
              RegisNumber: Schema.String.annotate({
                description: 'Registration Number',
                jsonSchemaExamples: ['081290010000006003XX'],
              }),
              Year: Schema.String.annotate({
                description: 'Year of Registration',
                jsonSchemaExamples: ['2015,2016,2017,2018,2019,2020'],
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
