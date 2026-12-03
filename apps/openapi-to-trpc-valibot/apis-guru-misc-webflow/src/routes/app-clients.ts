import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppClientSchema, AppClientsSchema, EmptySchema, PostAppClientsSchema } from '../components'

const t = initTRPC.create()

export const appClientsRouter = t.router({
  getAppClients: t.procedure
    .input(v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })))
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
    .input(v.object({ appClientId: v.string() }))
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClientsAppClientId: t.procedure
    .input(v.object({ appClientId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppClientsAppClientId: t.procedure
    .input(
      v.object({
        appClientId: v.string(),
        defaultLoginUrl: v.optional(
          v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/)),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        loginUrls: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
        ),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
