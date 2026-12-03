import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure
    .input(
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        password: z.string().exactOptional(),
        nonce: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        app_metadata: z.object({}).exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdentitiesAuthorize: t.procedure
    .input(
      z.object({
        provider: z.string().regex(/^[a-zA-Z0-9]+$/),
        scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
        redirect_to: z.url().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdentitiesIdentityId: t.procedure
    .input(z.object({ identityId: z.uuid() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserOauthGrants: t.procedure
    .output(
      z.array(
        z.object({
          client: z
            .object({
              id: z.uuid().meta({ description: 'Unique client identifier' }).exactOptional(),
              name: z
                .string()
                .meta({ description: 'Human-readable name of the client application' })
                .exactOptional(),
              uri: z
                .url()
                .meta({ description: "URL of the client application's homepage" })
                .exactOptional(),
              logo_uri: z
                .url()
                .meta({ description: "URL of the client application's logo" })
                .exactOptional(),
            })
            .meta({ description: 'OAuth client details' })
            .exactOptional(),
          scopes: z
            .array(z.string())
            .meta({ description: 'List of scopes granted to this client' })
            .exactOptional(),
          granted_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp when grant was authorized' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserOauthGrants: t.procedure.input(z.object({ client_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
