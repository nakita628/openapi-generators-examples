import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const dgcerRouter = t.router({
  postDgcerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              CNAME: Schema.String.annotate({
                description: 'CANDIDATE NAME',
                jsonSchemaExamples: ['RAMESH KUMAR'],
              }),
              REGNO: Schema.String.annotate({
                description: 'REGN NO',
                jsonSchemaExamples: ['8/300001'],
              }),
              RROLL: Schema.String.annotate({
                description: 'ROLL NO',
                jsonSchemaExamples: ['130001'],
              }),
              YEAR: Schema.String.annotate({
                description: 'YEAR',
                jsonSchemaExamples: ['2019,2020'],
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
