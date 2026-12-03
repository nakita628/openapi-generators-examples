import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Users: t.procedure
    .input(
      z.object({
        q: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      z.object({
        activate: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        groupIds: z.array(z.string().meta({ examples: ['{{groupId}}'] })).exactOptional(),
        profile: z
          .object({
            email: z
              .string()
              .meta({ examples: ['isaac@{{email-suffix}}'] })
              .exactOptional(),
            firstName: z
              .string()
              .meta({ examples: ['Isaac'] })
              .exactOptional(),
            lastName: z
              .string()
              .meta({ examples: ['Brock'] })
              .exactOptional(),
            login: z
              .string()
              .meta({ examples: ['isaac@{{email-suffix}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersUserId: t.procedure.input(z.object({ userId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        credentials: z
          .object({
            recovery_question: z
              .object({
                answer: z
                  .string()
                  .meta({ examples: ['Annie Oakley'] })
                  .exactOptional(),
                question: z
                  .string()
                  .meta({ examples: ["Who's a major player in the cowboy scene?"] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdAppLinks: t.procedure.input(z.object({ userId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersUserIdCredentialsChangePassword: t.procedure
    .input(
      z.object({
        userId: z.string(),
        newPassword: z
          .object({
            value: z
              .string()
              .meta({ examples: ['uTVM,TPw55'] })
              .exactOptional(),
          })
          .exactOptional(),
        oldPassword: z
          .object({
            value: z
              .string()
              .meta({ examples: ['{{password}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsChangeRecoveryQuestion: t.procedure
    .input(
      z.object({
        userId: z.string(),
        password: z
          .object({
            value: z
              .string()
              .meta({ examples: ['{{password}}'] })
              .exactOptional(),
          })
          .exactOptional(),
        recovery_question: z
          .object({
            answer: z
              .string()
              .meta({ examples: ['My recovery credentials are updated'] })
              .exactOptional(),
            question: z
              .string()
              .meta({ examples: ['What happens when I update my question'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsForgotPassword: t.procedure
    .input(
      z.object({
        userId: z.string(),
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdGroups: t.procedure.input(z.object({ userId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersUserIdLifecycleActivate: t.procedure
    .input(
      z.object({
        userId: z.string(),
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleDeactivate: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleExpirePassword: t.procedure
    .input(
      z.object({
        userId: z.string(),
        tempPassword: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetFactors: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetPassword: t.procedure
    .input(
      z.object({
        userId: z.string(),
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleSuspend: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnlock: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnsuspend: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdSessions: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
