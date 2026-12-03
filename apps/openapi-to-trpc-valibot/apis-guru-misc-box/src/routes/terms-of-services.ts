import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaskSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServicesRouter = t.router({
  getTermsOfServices: t.procedure
    .input(v.partial(v.object({ tos_type: v.picklist(['external', 'managed']) })))
    .output(TermsOfServicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServices: t.procedure
    .input(
      v.object({
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
        tos_type: v.optional(
          v.pipe(
            v.picklist(['external', 'managed']),
            v.description('The type of user to set the terms of\nservice for.'),
            v.metadata({ examples: ['managed'] }),
          ),
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsOfServicesTermsOfServiceId: t.procedure
    .input(v.object({ terms_of_service_id: v.string() }))
    .output(TermsOfServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServicesTermsOfServiceId: t.procedure
    .input(
      v.object({
        terms_of_service_id: v.string(),
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
      }),
    )
    .output(TermsOfServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
