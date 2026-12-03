import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ClientCertificateSchema,
  ClientCertificatesSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const clientcertificatesRouter = t.router({
  getClientcertificatesClientcertificateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientcertificate_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientcertificatesClientcertificateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientcertificate_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientcertificatesClientcertificateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientcertificate_id: Schema.String,
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientcertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientCertificatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientcertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the ClientCertificate.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
