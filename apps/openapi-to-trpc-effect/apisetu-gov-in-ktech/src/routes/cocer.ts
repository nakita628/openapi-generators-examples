import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cocerRouter = t.router({
  postCocerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              cert_type: Schema.String.annotate({
                description: 'cert_type',
                jsonSchemaExamples: ['Registration'],
              }),
              company_name: Schema.String.annotate({
                description: 'company_name',
                jsonSchemaExamples: ['Solution Pollution BMS'],
              }),
              reg_no: Schema.String.annotate({
                description: 'reg_no',
                jsonSchemaExamples: ['IT/Registration/0477/2019-20'],
              }),
              sector: Schema.String.annotate({ description: 'sector', jsonSchemaExamples: ['IT'] }),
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
