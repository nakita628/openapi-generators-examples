import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CredentialSchema, CustomerLinkSchema, SelfLinkSchema } from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentials: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(CredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCredentials: t.procedure
    .input(CredentialSchema)
    .output(CredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(CredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCredentialsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _links: z
          .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        customerId: z.string().meta({ description: "The credential's customer ID." }),
        expiredTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "The credential's expired time." })
          .exactOptional(),
        password: z.string().meta({ description: "The credential's password.", writeOnly: true }),
        username: z.string().meta({ description: "Credential's username." }),
      }),
    )
    .output(CredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCredentialsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
