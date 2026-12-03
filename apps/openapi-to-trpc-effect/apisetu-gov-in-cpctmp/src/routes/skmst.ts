import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const skmstRouter = t.router({
  postSkmstCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              txt10thRollNo: Schema.String.annotate({
                description: '10thRollNumber',
                jsonSchemaExamples: ['eg 000000001'],
              }),
              txtCandidateAppSeq: Schema.String.annotate({
                description: 'Registration Number',
                jsonSchemaExamples: ['0000001'],
              }),
              txtExamDate: Schema.String.annotate({
                description: 'ExamDate',
                jsonSchemaExamples: ['yyyy-mm-dd'],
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
