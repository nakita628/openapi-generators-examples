import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const telephonyCredentialsRouter = t.router({
  getTelephonyCredentials: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[tag]': z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[status]': z.string().exactOptional(),
        'filter[resource_id]': z.string().exactOptional(),
        'filter[sip_username]': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TelephonyCredentialSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentials: t.procedure
    .input(TelephonyCredentialCreateRequestSchema)
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelephonyCredentialsTags: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [1] })
                .exactOptional(),
              tag: z
                .string()
                .meta({ examples: ['a_tag'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelephonyCredentialsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelephonyCredentialsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTelephonyCredentialsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        connection_id: z
          .string()
          .meta({
            description: 'Identifies the Credential Connection this credential is associated with.',
            examples: ['987654321'],
          })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'ISO-8601 formatted date indicating when the credential will expire.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
            examples: ['some_tag'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentialsIdActionsAction: t.procedure
    .input(z.object({ id: z.string(), action: z.enum(['activate', 'deactivate']) }))
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentialsIdToken: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
