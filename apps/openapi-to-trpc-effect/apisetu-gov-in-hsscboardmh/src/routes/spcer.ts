import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const spcerRouter = t.router({
  postSpcerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              exsession: Schema.String.annotate({
                description: 'Exam Session',
                jsonSchemaExamples: ['MAR or OCT'],
              }),
              rollnumber: Schema.String.annotate({
                description: 'Seat No',
                jsonSchemaExamples: ['C183286'],
              }),
              totalmarks: Schema.String.annotate({
                description: 'Total Marks',
                jsonSchemaExamples: ['517'],
              }),
              year: Schema.String.annotate({ description: 'Year', jsonSchemaExamples: ['2015'] }),
            }),
          ),
          consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
          format: Schema.Literals(['xml', 'pdf']).annotate({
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
