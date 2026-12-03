import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

const t = initTRPC.create()

export const githubRouter = t.router({
  getGithub: t.procedure.output(TransactionIdSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubApplications: t.procedure.output(z.array(ApplicationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubCallback: t.procedure
    .input(
      z.object({
        code: z.string().exactOptional(),
        state: z.string().exactOptional(),
        error: z.string().exactOptional(),
        error_description: z.string().exactOptional(),
        error_uri: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubKeys: t.procedure.output(z.array(KeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLink: t.procedure
    .input(
      z.object({
        transactionId: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGithubLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLogin: t.procedure
    .input(
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubRedeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubSignup: t.procedure
    .input(
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubSignup: t.procedure
    .input(
      z.object({
        transactionId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        otherId: z.string().exactOptional(),
        otherEmail: z.string().exactOptional(),
        password: z.string().exactOptional(),
        autoLink: z.string().exactOptional(),
        terms: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubUsername: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
