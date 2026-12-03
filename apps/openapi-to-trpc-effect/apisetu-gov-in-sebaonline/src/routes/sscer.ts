import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const sscerRouter = t.router({
  postSscerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              Cent: Schema.String.annotate({
                description: 'Roll',
                jsonSchemaExamples: ['B18-006'],
              }),
              MName: Schema.String.annotate({
                description: 'Mother Name',
                jsonSchemaExamples: ['Sana Khan'],
              }),
              Name: Schema.String.annotate({
                description: 'Name',
                jsonSchemaExamples: ['Abdul Khan'],
              }),
              RROLL: Schema.String.annotate({ description: 'No.', jsonSchemaExamples: ['XXX6'] }),
              YEAR: Schema.String.annotate({ description: 'Year', jsonSchemaExamples: ['2018'] }),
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
