import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const hmipcRouter = t.router({
  postHmipcCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              customer_Id: Schema.String.annotate({
                description: 'Customer No',
                jsonSchemaExamples: ['9520949605'],
              }),
              policy_Number: Schema.String.annotate({
                description: 'Policy Number',
                jsonSchemaExamples: ['500100501910002284'],
              }),
              policy_StartDate: Schema.String.annotate({
                description: 'Policy Start Date',
                jsonSchemaExamples: ['06/03/2020'],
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
