import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClientCertificateSchema,
  ClientCertificatesSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const clientcertificatesRouter = t.router({
  getClientcertificatesClientcertificateId: t.procedure
    .input(v.object({ clientcertificate_id: v.string() }))
    .output(ClientCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientcertificatesClientcertificateId: t.procedure
    .input(v.object({ clientcertificate_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientcertificatesClientcertificateId: t.procedure
    .input(
      v.object({
        clientcertificate_id: v.string(),
        patchOperations: v.optional(
          v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        ),
      }),
    )
    .output(ClientCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientcertificates: t.procedure
    .input(v.partial(v.object({ position: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .output(ClientCertificatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientcertificates: t.procedure
    .input(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('The description of the ClientCertificate.'),
          ),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            ),
          ),
        }),
      ),
    )
    .output(ClientCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
