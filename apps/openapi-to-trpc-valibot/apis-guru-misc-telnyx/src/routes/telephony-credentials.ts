import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaginationMetaSchema,
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const telephonyCredentialsRouter = t.router({
  getTelephonyCredentials: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[tag]': v.optional(v.string()),
        'filter[name]': v.optional(v.string()),
        'filter[status]': v.optional(v.string()),
        'filter[resource_id]': v.optional(v.string()),
        'filter[sip_username]': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(TelephonyCredentialSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentials: t.procedure
    .input(TelephonyCredentialCreateRequestSchema)
    .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelephonyCredentialsTags: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                tag: v.pipe(v.string(), v.metadata({ examples: ['a_tag'] })),
              }),
            ),
          ),
          meta: PaginationMetaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelephonyCredentialsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelephonyCredentialsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTelephonyCredentialsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies the Credential Connection this credential is associated with.',
            ),
            v.metadata({ examples: ['987654321'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO-8601 formatted date indicating when the credential will expire.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        ),
        name: v.optional(v.string()),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
            ),
            v.metadata({ examples: ['some_tag'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentialsIdActionsAction: t.procedure
    .input(v.object({ id: v.string(), action: v.picklist(['activate', 'deactivate']) }))
    .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentialsIdToken: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
