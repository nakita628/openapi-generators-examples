import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

const t = initTRPC.create()

export const githubRouter = t.router({
  getGithub: t.procedure.output(TransactionIdSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubApplications: t.procedure.output(v.array(ApplicationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubCallback: t.procedure
    .input(
      v.partial(
        v.object({
          code: v.string(),
          state: v.string(),
          error: v.string(),
          error_description: v.string(),
          error_uri: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubKeys: t.procedure.output(v.array(KeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLink: t.procedure
    .input(v.partial(v.object({ transactionId: v.string(), redirectUrl: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGithubLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLogin: t.procedure
    .input(v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubRedeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubSignup: t.procedure
    .input(v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubSignup: t.procedure
    .input(
      v.partial(
        v.object({
          transactionId: v.string(),
          name: v.string(),
          otherId: v.string(),
          otherEmail: v.string(),
          password: v.string(),
          autoLink: v.string(),
          terms: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubUsername: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
