import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClientCertificateSchema,
  ClientCertificatesSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const clientcertificatesRouter = t.router({
  getClientcertificatesClientcertificateId: t.procedure
    .input(z.object({ clientcertificate_id: z.string() }))
    .output(ClientCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientcertificatesClientcertificateId: t.procedure
    .input(z.object({ clientcertificate_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientcertificatesClientcertificateId: t.procedure
    .input(
      z.object({
        clientcertificate_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
      }),
    )
    .output(ClientCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientcertificates: t.procedure
    .input(z.object({ position: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .output(ClientCertificatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientcertificates: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .meta({ description: 'The description of the ClientCertificate.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(ClientCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
