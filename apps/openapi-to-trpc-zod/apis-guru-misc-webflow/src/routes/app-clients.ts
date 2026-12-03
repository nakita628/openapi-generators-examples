import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppClientSchema, AppClientsSchema, EmptySchema, PostAppClientsSchema } from '../components'

const t = initTRPC.create()

export const appClientsRouter = t.router({
  getAppClients: t.procedure
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(AppClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppClients: t.procedure
    .input(PostAppClientsSchema)
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClients: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppClientsAppClientId: t.procedure
    .input(z.object({ appClientId: z.string() }))
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClientsAppClientId: t.procedure
    .input(z.object({ appClientId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppClientsAppClientId: t.procedure
    .input(
      z.object({
        appClientId: z.string(),
        defaultLoginUrl: z
          .string()
          .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
