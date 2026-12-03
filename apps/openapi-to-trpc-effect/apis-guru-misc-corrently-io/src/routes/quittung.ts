import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const quittungRouter = t.router({
  postQuittungCommit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          description:
            'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungCreate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          description:
            "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungPrepare: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          description: 'All collected values for an account (eq. session).',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTse: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'JSON object that got signed by TSE.' }),
          ),
          publickey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Public Key of TSE' }),
          ),
          raw: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Datastring of JSON Object as it got used to create signature.',
            }),
          ),
          signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resulting signature by signing raw datastring using private key of TSE.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsedata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsesignature: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuittungZugferd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
