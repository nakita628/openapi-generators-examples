import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Users: t.procedure
    .input(v.partial(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      v.partial(
        v.object({
          activate: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          groupIds: v.array(v.pipe(v.string(), v.metadata({ examples: ['{{groupId}}'] }))),
          profile: v.partial(
            v.object({
              email: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
              firstName: v.pipe(v.string(), v.metadata({ examples: ['Isaac'] })),
              lastName: v.pipe(v.string(), v.metadata({ examples: ['Brock'] })),
              login: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersUserId: t.procedure.input(v.object({ userId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersUserId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        credentials: v.optional(
          v.partial(
            v.object({
              recovery_question: v.partial(
                v.object({
                  answer: v.pipe(v.string(), v.metadata({ examples: ['Annie Oakley'] })),
                  question: v.pipe(
                    v.string(),
                    v.metadata({ examples: ["Who's a major player in the cowboy scene?"] }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdAppLinks: t.procedure.input(v.object({ userId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersUserIdCredentialsChangePassword: t.procedure
    .input(
      v.object({
        userId: v.string(),
        newPassword: v.optional(
          v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['uTVM,TPw55'] })) }),
          ),
        ),
        oldPassword: v.optional(
          v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsChangeRecoveryQuestion: t.procedure
    .input(
      v.object({
        userId: v.string(),
        password: v.optional(
          v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
          ),
        ),
        recovery_question: v.optional(
          v.partial(
            v.object({
              answer: v.pipe(
                v.string(),
                v.metadata({ examples: ['My recovery credentials are updated'] }),
              ),
              question: v.pipe(
                v.string(),
                v.metadata({ examples: ['What happens when I update my question'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsForgotPassword: t.procedure
    .input(
      v.object({
        userId: v.string(),
        sendEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdGroups: t.procedure.input(v.object({ userId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersUserIdLifecycleActivate: t.procedure
    .input(
      v.object({
        userId: v.string(),
        sendEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleDeactivate: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleExpirePassword: t.procedure
    .input(
      v.object({
        userId: v.string(),
        tempPassword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetFactors: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetPassword: t.procedure
    .input(
      v.object({
        userId: v.string(),
        sendEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleSuspend: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnlock: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnsuspend: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdSessions: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
