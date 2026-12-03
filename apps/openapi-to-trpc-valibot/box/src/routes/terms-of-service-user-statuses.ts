import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TermsOfServiceUserStatusSchema, TermsOfServiceUserStatusesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServiceUserStatusesRouter = t.router({
  getTermsOfServiceUserStatuses: t.procedure
    .input(v.object({ tos_id: v.string(), user_id: v.optional(v.string()) }))
    .output(TermsOfServiceUserStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServiceUserStatuses: t.procedure
    .input(
      v.object({
        tos: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('terms_of_service'),
              v.description('The type of object.'),
              v.metadata({ examples: ['terms_of_service'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of terms of service.'),
              v.metadata({ examples: ['1232132'] }),
            ),
          }),
          v.description('The terms of service to set the status for.'),
        ),
        user: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('user'),
              v.description('The type of object.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of user.'),
              v.metadata({ examples: ['3423423'] }),
            ),
          }),
          v.description('The user to set the status for.'),
        ),
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(TermsOfServiceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusId: t.procedure
    .input(
      v.object({
        terms_of_service_user_status_id: v.string(),
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(TermsOfServiceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
