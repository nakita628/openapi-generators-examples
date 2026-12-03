import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const regriiRouter = t.router({
  postRegriiCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              regno: Schema.String.annotate({
                description: 'Regitration No',
                jsonSchemaExamples: ['1'],
              }),
              sro_id: Schema.String.annotate({
                description: 'SRO Name',
                jsonSchemaExamples: [
                  'Barhi,Bokaro,Bundu,Chaibasa,Chakradharpur,Chandil,Chatra,Deoghar,Dhanbad,Dumka,Dumri,Garhwa,Ghatshil',
                ],
              }),
              yr: Schema.String.annotate({ description: 'Year', jsonSchemaExamples: ['20XX'] }),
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
