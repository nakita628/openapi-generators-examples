import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const ctcerRouter = t.router({
  postCtcerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              RefNo: Schema.String.annotate({
                description: 'Application Reference Number',
                jsonSchemaExamples: ['Ex. JHRC/2018/236543'],
              }),
              TokenNo: Schema.String.annotate({
                description: 'Certificate Token Number',
                jsonSchemaExamples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
                ],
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
