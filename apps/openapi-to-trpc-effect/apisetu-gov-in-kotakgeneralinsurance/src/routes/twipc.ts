import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const twipcRouter = t.router({
  postTwipcCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              PolicyNo: Schema.String.annotate({
                description: 'PolicyNo',
                jsonSchemaExamples: ['PolicyNo'],
              }),
              Val: Schema.String.annotate({
                description: 'Enter Value',
                jsonSchemaExamples: [
                  'Please enter EngineNumber and ChasisNumber for motor cases and MobileNumber for health cases',
                ],
              }),
              Verification: Schema.String.annotate({
                description: 'Verification Field',
                jsonSchemaExamples: ['EngineNumber,ChasisNumber, MobileNumber'],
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
